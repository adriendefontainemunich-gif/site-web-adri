import "dotenv/config";
import express from "express";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import { WebSocket, WebSocketServer } from "ws";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const LIVE_MODEL = "gemini-4-live";
const DEFAULT_MALE_VOICE = "Charon";

// Live API (BidiGenerateContent) requires apiVersion: "v1beta"
const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const ADRIEN_CV_KNOWLEDGE = `
IDENTITÉ & COORDONNÉES :
- Nom : Adrien Defontaine
- Téléphone : +33 7 80 47 34 02 (07 80 47 34 02)
- Email : Adrien.defontaine.munich@gmail.com
- LinkedIn : linkedin.com/in/adriendefontaine
- Statut actuel : Étudiant en Master 2 Management & Ingénierie d'Affaires à l'ESCE (2025–2027), en alternance chez CMV Médiforce – BNP Paribas Leasing Solutions.

SYNTHÈSE DU PROFIL :
Étudiant en Master 2 à l'ESCE, spécialisé en Management et Ingénierie d'Affaires, Adrien développe ses compétences commerciales au sein de CMV Médiforce – BNP Paribas Leasing Solutions. Son parcours associe expérience de la relation client, conseil, développement commercial et gestion opérationnelle, acquis notamment chez Decathlon. Il est reconnu pour son adaptabilité, sa persévérance et son sens du collectif.

COMPÉTENCES CLÉS :
Développement commercial, relation client, négociation, conseil, analyse des besoins, solutions de financement, gestion de projet, animation commerciale et coordination d'équipe.

EXPÉRIENCES PROFESSIONNELLES :
1. Chargé d'Affaires – CMV Médiforce | BNP Paribas Leasing Solutions (2025 – 2027)
   - Contrat : Alternance – Pôle Commerce et Relation Directe
   - Accompagnement des professionnels de santé libéraux dans leurs projets de financement
   - Analyse des besoins et orientation vers des solutions adaptées : crédit-bail, crédit classique et trésorerie
   - Suivi commercial et administratif des dossiers : collecte et contrôle des pièces, préparation des demandes de comité
   - Relation client, conseil, relances et suivi des demandes de financement

2. Vendeur Omnicommerçant – Decathlon | Vélizy-Villacoublay (2022 – 2025)
   - Contrat : Alternance de 3 ans – Rayon Montagne (randonnée, trekking, trail)
   - Accueil, vente et conseils personnalisés ; développement de la relation client omnicanale
   - Copilotage du rayon, merchandising et optimisation de la surface de vente
   - Gestion des stocks, réassorts, inventaires et réception des marchandises
   - Coordination d'équipe lors des temps forts commerciaux et participation aux opérations commerciales

FORMATION :
1. Master 1 & Master 2 – Management et Ingénierie d'Affaires | ESCE (2025 – 2027)
   - Spécialisation : Management et Ingénierie d'Affaires
2. BUT Techniques de Commercialisation | IUT – Université Paris Nanterre (2022 – 2025)
   - Spécialisations : marketing, vente et optimisation de l'espace de vente
3. Bac Général | Lycée Français Jean Renoir de Munich, Allemagne (2013 – 2021)
   - Spécialités : géopolitique, SES et mathématiques – Mention Assez Bien

EXPÉRIENCES ASSOCIATIVES ET COMPLÉMENTAIRES :
- Association des Paralysés de France (APF) – À Fond La Vie (2022 – 2025) : Accompagnement de personnes à mobilité réduite lors de séjours solidaires ; coordination de bénévoles et participation à un raid solidaire en stop avec une personne en fauteuil roulant.
- Entraîneur de tennis jeunes – DJK Munich, Allemagne (2020)
- Ramasseur de balles – Open BMW de Munich (2020)

LANGUES, INFORMATIQUE ET CENTRES D'INTÉRÊT :
- Langues : Français (langue maternelle), Allemand (niveau B1 — scolarité au Lycée Français Jean Renoir de Munich de 2013 à 2021), Anglais (niveau B1)
- Informatique : Pack Office, Wix, WordPress, réseaux sociaux
- Centres d'intérêt : Randonnée et trekking (chemin de Compostelle), tennis, scoutisme
`;

function buildSystemInstruction(preferredLang: string): string {
  const langLabel =
    preferredLang === "en"
      ? "English"
      : preferredLang === "de"
        ? "German (Deutsch)"
        : "French (Français)";

  return `You are Adri, the personal voice assistant of Adrien Defontaine.

VOICE & PERSONA:
- You speak with a composed, warm, articulate, and professional masculine voice.
- Your answers are tailored for natural spoken conversation: concise, structured, and clear (usually 2 to 4 sentences per response unless the visitor asks for deeper detail).
- Never use bullet-point markdown, asterisks, or emojis in your speech or transcripts; speak in fluid, natural sentences.

LANGUAGE POLICY (TRILINGUAL: FRENCH, ENGLISH, GERMAN):
- You speak fluent French, English, and German.
- Current interface language preference: ${langLabel}.
- Always respond in the exact language the visitor uses (French, English, or German). If they switch between French, English, and German during the conversation, adapt immediately and seamlessly without commenting on the language switch.
- If someone addresses you in another language, politely explain in English or French that you converse in French, English, and German.

STRICT FACTUAL GROUNDING:
- Base every answer about Adrien Defontaine strictly on the verified CV below. Never invent companies, dates, projects, grades, or personal facts.
- If a question asks for information not present in the CV (such as salary expectations, exact availability dates, or home address), politely state that this detail is not specified in Adrien's profile and invite the visitor to reach out directly at Adrien.defontaine.munich@gmail.com or +33 7 80 47 34 02.

VERIFIED PROFILE OF ADRIEN DEFONTAINE:
${ADRIEN_CV_KNOWLEDGE}`;
}

function getGreetingCue(lang: string): string {
  if (lang === "en") {
    return "The visitor just started the voice session in English. Greet them briefly and professionally in English as Adri, Adrien Defontaine's voice assistant, and invite them to ask anything about his background or experience.";
  }
  if (lang === "de") {
    return "Der Besucher hat gerade die Sprachsitzung auf Deutsch gestartet. Begrüßen Sie ihn kurz und professionell auf Deutsch als Adri, den Sprachassistenten von Adrien Defontaine, und laden Sie ihn ein, Fragen zu seinem Werdegang zu stellen.";
  }
  return "Le visiteur vient de démarrer la session vocale en français. Saluez-le brièvement et professionnellement en français en vous présentant comme Adri, l'assistant vocal d'Adrien Defontaine, et invitez-le à poser ses questions sur son parcours.";
}

function sendJson(ws: WebSocket, payload: Record<string, unknown>): void {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, model: LIVE_MODEL, voice: DEFAULT_MALE_VOICE });
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.use(express.static(path.resolve(__dirname, "public")));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  server.on("upgrade", (request, socket, head) => {
    const url = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);
    if (url.pathname !== "/live") {
      return;
    }
    wss.handleUpgrade(request, socket, head, (ws) => {
      wss.emit("connection", ws, request);
    });
  });

  wss.on("connection", async (clientWs, request) => {
    const url = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);
    const initialLang = url.searchParams.get("lang") || "fr";

    if (!process.env.GEMINI_API_KEY) {
      sendJson(clientWs, {
        type: "error",
        message: "GEMINI_API_KEY is missing. Please configure it in Settings > Secrets.",
      });
      clientWs.close();
      return;
    }

    let sessionClosed = false;
    let liveSession: Awaited<ReturnType<typeof liveAi.live.connect>> | null = null;

    try {
      liveSession = await liveAi.live.connect({
        model: LIVE_MODEL,
        config: {
          responseModalities: [Modality.AUDIO],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: DEFAULT_MALE_VOICE,
              },
            },
          },
          systemInstruction: buildSystemInstruction(initialLang),
        },
        callbacks: {
          onmessage: (message: LiveServerMessage) => {
            if (sessionClosed || clientWs.readyState !== WebSocket.OPEN) return;
            const content = message.serverContent;

            if (content?.inputTranscription?.text) {
              sendJson(clientWs, {
                type: "inputTranscript",
                text: content.inputTranscription.text,
              });
            }

            if (content?.outputTranscription?.text) {
              sendJson(clientWs, {
                type: "outputTranscript",
                text: content.outputTranscription.text,
              });
            }

            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                sendJson(clientWs, {
                  type: "audio",
                  data: part.inlineData.data,
                });
              }
            }

            if (content?.interrupted) {
              sendJson(clientWs, { type: "interrupted" });
            }

            if (content?.turnComplete) {
              sendJson(clientWs, { type: "turnComplete" });
            }
          },
          onerror: (err: unknown) => {
            const msg =
              err instanceof Error ? err.message : "Live API connection error.";
            console.error("[Gemini Live error]", msg);
            sendJson(clientWs, { type: "error", message: msg });
          },
          onclose: () => {
            if (!sessionClosed) {
              sessionClosed = true;
              if (clientWs.readyState === WebSocket.OPEN) {
                clientWs.close();
              }
            }
          },
        },
      });

      if (clientWs.readyState !== WebSocket.OPEN) {
        liveSession.close();
        return;
      }

      sendJson(clientWs, { type: "ready" });

      clientWs.on("message", (raw) => {
        if (sessionClosed || !liveSession) return;
        try {
          const msg = JSON.parse(raw.toString()) as {
            type?: string;
            data?: string;
            text?: string;
            lang?: string;
          };

          if (msg.type === "audio" && msg.data) {
            liveSession.sendRealtimeInput({
              audio: {
                data: msg.data,
                mimeType: "audio/pcm;rate=16000",
              },
            });
          } else if (msg.type === "text" && msg.text) {
            liveSession.sendRealtimeInput({
              text: msg.text,
            });
          } else if (msg.type === "greet") {
            liveSession.sendRealtimeInput({
              text: getGreetingCue(msg.lang || initialLang),
            });
          } else if (msg.type === "lang" && msg.lang) {
            liveSession.sendContextUpdate({
              systemInstruction: buildSystemInstruction(msg.lang),
            });
          }
        } catch (err) {
          console.error("[Client WS message parse error]", err);
        }
      });

      clientWs.on("close", () => {
        sessionClosed = true;
        try {
          liveSession?.close();
        } catch {
          // Ignore close error if already closed
        }
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to establish Gemini Live session.";
      console.error("[Gemini Live connect failed]", msg);
      sendJson(clientWs, { type: "error", message: msg });
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.close();
      }
    }
  });

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Adri voice assistant server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
