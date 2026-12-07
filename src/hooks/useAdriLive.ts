import { useCallback, useEffect, useRef, useState } from "react";
import type { SupportedLang } from "../data/adrienProfile";

export type VoiceSessionStatus =
  | "idle"
  | "connecting"
  | "listening"
  | "speaking"
  | "muted"
  | "error";

export interface TranscriptMessage {
  id: string;
  speaker: "user" | "adri";
  text: string;
}

interface ServerLiveEvent {
  type:
    | "ready"
    | "audio"
    | "inputTranscript"
    | "outputTranscript"
    | "interrupted"
    | "turnComplete"
    | "error";
  data?: string;
  text?: string;
  message?: string;
}

function float32ToPcm16Base64(float32: Float32Array): string {
  const buffer = new ArrayBuffer(float32.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < float32.length; i++) {
    const clamped = Math.max(-1, Math.min(1, float32[i]));
    view.setInt16(i * 2, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
  }
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64Pcm16ToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const sampleCount = Math.floor(bytes.byteLength / 2);
  const float32 = new Float32Array(sampleCount);
  for (let i = 0; i < sampleCount; i++) {
    float32[i] = view.getInt16(i * 2, true) / 32768;
  }
  return float32;
}

function mergeTranscriptChunk(existing: string, incoming: string): string {
  if (!existing) return incoming.trimStart();
  if (!incoming) return existing;
  // Avoid double spaces while preserving natural spacing between word chunks
  const needsSpace =
    !/\s$/.test(existing) &&
    !/^\s/.test(incoming) &&
    !/^[.,!?;:’'")]/.test(incoming);
  return needsSpace ? `${existing} ${incoming}` : `${existing}${incoming}`;
}

export function useAdriLive(lang: SupportedLang) {
  const [status, setStatus] = useState<VoiceSessionStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [micAvailable, setMicAvailable] = useState(true);
  const [transcript, setTranscript] = useState<TranscriptMessage[]>([]);
  const [audioLevel, setAudioLevel] = useState(0);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const inputAnalyserRef = useRef<AnalyserNode | null>(null);
  const outputAnalyserRef = useRef<AnalyserNode | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const isMutedRef = useRef<boolean>(false);
  const sessionReadyRef = useRef<boolean>(false);
  const activeSpeakerTurnRef = useRef<"user" | "adri" | null>(null);
  const rafRef = useRef<number | null>(null);
  const langRef = useRef<SupportedLang>(lang);

  useEffect(() => {
    langRef.current = lang;
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN && sessionReadyRef.current) {
      wsRef.current.send(JSON.stringify({ type: "lang", lang }));
    }
  }, [lang]);

  const stopPlayback = useCallback(() => {
    for (const src of activeSourcesRef.current) {
      try {
        src.stop();
        src.disconnect();
      } catch {
        // Ignore already stopped source
      }
    }
    activeSourcesRef.current.clear();
    nextStartTimeRef.current = 0;
  }, []);

  const cleanup = useCallback(() => {
    sessionReadyRef.current = false;
    activeSpeakerTurnRef.current = null;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    stopPlayback();

    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
        processorRef.current.onaudioprocess = null;
      } catch {
        // Ignore
      }
      processorRef.current = null;
    }

    if (micStreamRef.current) {
      for (const track of micStreamRef.current.getTracks()) {
        track.stop();
      }
      micStreamRef.current = null;
    }

    if (inputCtxRef.current) {
      inputCtxRef.current.close().catch(() => {});
      inputCtxRef.current = null;
    }

    if (outputCtxRef.current) {
      outputCtxRef.current.close().catch(() => {});
      outputCtxRef.current = null;
    }

    inputAnalyserRef.current = null;
    outputAnalyserRef.current = null;

    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // Ignore
      }
      wsRef.current = null;
    }

    setAudioLevel(0);
    setIsMuted(false);
    isMutedRef.current = false;
  }, [stopPlayback]);

  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  const startLevelMeter = useCallback(() => {
    const buffer = new Uint8Array(64);
    const tick = () => {
      let peak = 0;
      const outAnalyser = outputAnalyserRef.current;
      const inAnalyser = inputAnalyserRef.current;

      if (outAnalyser && activeSourcesRef.current.size > 0) {
        outAnalyser.getByteTimeDomainData(buffer);
        for (let i = 0; i < buffer.length; i++) {
          const val = Math.abs((buffer[i] - 128) / 128);
          if (val > peak) peak = val;
        }
      } else if (inAnalyser && !isMutedRef.current) {
        inAnalyser.getByteTimeDomainData(buffer);
        for (let i = 0; i < buffer.length; i++) {
          const val = Math.abs((buffer[i] - 128) / 128);
          if (val > peak) peak = val;
        }
      }

      setAudioLevel((prev) => prev * 0.65 + Math.min(1, peak * 2.2) * 0.35);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const playAudioChunk = useCallback((base64Data: string) => {
    const ctx = outputCtxRef.current;
    if (!ctx) return;

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const float32 = base64Pcm16ToFloat32(base64Data);
    if (float32.length === 0) return;

    const audioBuffer = ctx.createBuffer(1, float32.length, 24000);
    audioBuffer.getChannelData(0).set(float32);

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;

    if (outputAnalyserRef.current) {
      source.connect(outputAnalyserRef.current);
      outputAnalyserRef.current.connect(ctx.destination);
    } else {
      source.connect(ctx.destination);
    }

    const startTime = Math.max(ctx.currentTime + 0.02, nextStartTimeRef.current);
    source.start(startTime);
    nextStartTimeRef.current = startTime + audioBuffer.duration;

    activeSourcesRef.current.add(source);
    setStatus("speaking");

    source.onended = () => {
      activeSourcesRef.current.delete(source);
      if (activeSourcesRef.current.size === 0 && sessionReadyRef.current) {
        setStatus(isMutedRef.current ? "muted" : "listening");
      }
    };
  }, []);

  const appendTranscript = useCallback((speaker: "user" | "adri", chunk: string) => {
    const text = chunk;
    if (!text) return;

    setTranscript((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.speaker === speaker && activeSpeakerTurnRef.current === speaker) {
        const updated = [...prev];
        updated[updated.length - 1] = {
          ...last,
          text: mergeTranscriptChunk(last.text, text),
        };
        return updated;
      }
      activeSpeakerTurnRef.current = speaker;
      return [
        ...prev,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          speaker,
          text: text.trimStart(),
        },
      ];
    });
  }, []);

  const connect = useCallback(
    async (options?: { initialPrompt?: string; greet?: boolean }) => {
      if (status === "connecting" || status === "listening" || status === "speaking") {
        return;
      }

      cleanup();
      setErrorMessage(null);
      setStatus("connecting");

      try {
        // Initialize 24kHz playback context on user gesture
        const outputCtx = new AudioContext({ sampleRate: 24000 });
        if (outputCtx.state === "suspended") {
          await outputCtx.resume();
        }
        const outAnalyser = outputCtx.createAnalyser();
        outAnalyser.fftSize = 128;
        outputCtxRef.current = outputCtx;
        outputAnalyserRef.current = outAnalyser;

        // Try capturing 16kHz microphone audio
        let hasMic = false;
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            audio: {
              echoCancellation: true,
              noiseSuppression: true,
              autoGainControl: true,
            },
          });
          micStreamRef.current = stream;
          const inputCtx = new AudioContext({ sampleRate: 16000 });
          if (inputCtx.state === "suspended") {
            await inputCtx.resume();
          }
          const inAnalyser = inputCtx.createAnalyser();
          inAnalyser.fftSize = 128;

          const source = inputCtx.createMediaStreamSource(stream);
          const processor = inputCtx.createScriptProcessor(4096, 1, 1);

          // Route through a zero-gain node to avoid mic loopback feedback
          const silentGain = inputCtx.createGain();
          silentGain.gain.value = 0;

          source.connect(inAnalyser);
          inAnalyser.connect(processor);
          processor.connect(silentGain);
          silentGain.connect(inputCtx.destination);

          inputCtxRef.current = inputCtx;
          inputAnalyserRef.current = inAnalyser;
          processorRef.current = processor;

          processor.onaudioprocess = (event) => {
            if (
              !sessionReadyRef.current ||
              isMutedRef.current ||
              !wsRef.current ||
              wsRef.current.readyState !== WebSocket.OPEN
            ) {
              return;
            }
            const channelData = event.inputBuffer.getChannelData(0);
            const base64 = float32ToPcm16Base64(channelData);
            wsRef.current.send(JSON.stringify({ type: "audio", data: base64 }));
          };

          hasMic = true;
          setMicAvailable(true);
        } catch {
          hasMic = false;
          setMicAvailable(false);
          setIsMuted(true);
          isMutedRef.current = true;
        }

        const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
        const ws = new WebSocket(
          `${protocol}//${window.location.host}/live?lang=${encodeURIComponent(langRef.current)}`
        );
        wsRef.current = ws;

        ws.onmessage = (event) => {
          let msg: ServerLiveEvent;
          try {
            msg = JSON.parse(event.data as string) as ServerLiveEvent;
          } catch {
            return;
          }

          if (msg.type === "ready") {
            sessionReadyRef.current = true;
            setStatus(hasMic ? "listening" : "muted");
            startLevelMeter();

            if (options?.initialPrompt) {
              appendTranscript("user", options.initialPrompt);
              activeSpeakerTurnRef.current = null;
              ws.send(JSON.stringify({ type: "text", text: options.initialPrompt }));
            } else if (options?.greet !== false) {
              ws.send(JSON.stringify({ type: "greet", lang: langRef.current }));
            }
          } else if (msg.type === "audio" && msg.data) {
            playAudioChunk(msg.data);
          } else if (msg.type === "inputTranscript" && msg.text) {
            appendTranscript("user", msg.text);
          } else if (msg.type === "outputTranscript" && msg.text) {
            appendTranscript("adri", msg.text);
          } else if (msg.type === "interrupted") {
            stopPlayback();
            activeSpeakerTurnRef.current = null;
            if (sessionReadyRef.current) {
              setStatus(isMutedRef.current ? "muted" : "listening");
            }
          } else if (msg.type === "turnComplete") {
            activeSpeakerTurnRef.current = null;
            if (activeSourcesRef.current.size === 0 && sessionReadyRef.current) {
              setStatus(isMutedRef.current ? "muted" : "listening");
            }
          } else if (msg.type === "error") {
            setErrorMessage(msg.message || "Live session error.");
            setStatus("error");
            cleanup();
          }
        };

        ws.onerror = () => {
          setErrorMessage("WebSocket connection to Adri failed.");
          setStatus("error");
          cleanup();
        };

        ws.onclose = () => {
          if (sessionReadyRef.current) {
            cleanup();
            setStatus("idle");
          }
        };
      } catch (err: unknown) {
        const msg =
          err instanceof Error ? err.message : "Failed to initialize audio.";
        setErrorMessage(msg);
        setStatus("error");
        cleanup();
      }
    },
    [
      appendTranscript,
      cleanup,
      playAudioChunk,
      startLevelMeter,
      status,
      stopPlayback,
    ]
  );

  const disconnect = useCallback(() => {
    cleanup();
    setStatus("idle");
  }, [cleanup]);

  const toggleMute = useCallback(() => {
    if (!micAvailable) return;
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    if (sessionReadyRef.current && activeSourcesRef.current.size === 0) {
      setStatus(nextMuted ? "muted" : "listening");
    }
  }, [micAvailable]);

  const sendTextMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN || !sessionReadyRef.current) {
        await connect({ initialPrompt: trimmed, greet: false });
        return;
      }

      appendTranscript("user", trimmed);
      activeSpeakerTurnRef.current = null;
      wsRef.current.send(JSON.stringify({ type: "text", text: trimmed }));
    },
    [appendTranscript, connect]
  );

  const clearTranscript = useCallback(() => {
    setTranscript([]);
    activeSpeakerTurnRef.current = null;
  }, []);

  return {
    status,
    errorMessage,
    isMuted,
    micAvailable,
    transcript,
    audioLevel,
    connect,
    disconnect,
    toggleMute,
    sendTextMessage,
    clearTranscript,
  };
}
