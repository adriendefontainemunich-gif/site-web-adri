export type SupportedLang = "fr" | "en" | "de";

export interface ExperienceItem {
  role: string;
  company: string;
  context: string;
  period: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail: string;
}

export interface LocalizedContent {
  nav: {
    profile: string;
    experience: string;
    education: string;
    contact: string;
    downloadCv: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    voiceSubtitle: string;
    startVoice: string;
    connecting: string;
    endVoice: string;
    muteMic: string;
    unmuteMic: string;
    micUnavailableNote: string;
    statusReady: string;
    statusConnecting: string;
    statusListening: string;
    statusSpeaking: string;
    statusMuted: string;
    statusError: string;
    textPlaceholder: string;
    sendButton: string;
    transcriptLabel: string;
    clearTranscript: string;
    emptyTranscript: string;
    starterLabel: string;
    starters: string[];
    speakerUser: string;
    speakerAdri: string;
  };
  sections: {
    profileTitle: string;
    skillsLabel: string;
    languagesLabel: string;
    toolsLabel: string;
    interestsLabel: string;
    experienceTitle: string;
    educationTitle: string;
    civicTitle: string;
  };
  profile: {
    summary: string;
    skills: string[];
    languages: string;
    tools: string;
    interests: string;
  };
  experiences: ExperienceItem[];
  education: EducationItem[];
  civic: {
    title: string;
    period: string;
    description: string;
    otherLabel: string;
    otherItems: string;
  };
  footer: {
    tagline: string;
    viewCv: string;
  };
}

export const CV_PDF_PATH =
  "/assets/aistudio/CV_Adrien_Defontaine_le_18_11_2026_a38dc709.pdf";

export const ADRIEN_CONTACT = {
  name: "Adrien Defontaine",
  phone: "07 80 47 34 02",
  phoneHref: "tel:+33780473402",
  email: "Adrien.defontaine.munich@gmail.com",
  linkedin: "linkedin.com/in/adriendefontaine",
  linkedinHref: "https://www.linkedin.com/in/adriendefontaine",
};

export const LOCALIZED_CONTENT: Record<SupportedLang, LocalizedContent> = {
  fr: {
    nav: {
      profile: "Profil",
      experience: "Expériences",
      education: "Formation",
      contact: "Contact",
      downloadCv: "CV PDF",
    },
    hero: {
      kicker: "Assistant vocal trilingue · Français · English · Deutsch",
      headline: "Bonjour, je suis Adri, l’assistant vocal d’Adrien.",
      subtitle:
        "Posez-moi vos questions à voix haute en français, en anglais ou en allemand sur le parcours d’Adrien Defontaine, son alternance chez BNP Paribas Leasing Solutions ou ses compétences commerciales.",
      voiceSubtitle: "Adri · Voix masculine et professionnelle",
      startVoice: "Parler avec Adri",
      connecting: "Connexion…",
      endVoice: "Terminer l’échange",
      muteMic: "Couper le micro",
      unmuteMic: "Activer le micro",
      micUnavailableNote:
        "Microphone indisponible ou refusé — vous pouvez tout de même écrire ci-dessous pour entendre Adri répondre de vive voix.",
      statusReady: "Prêt pour l’échange",
      statusConnecting: "Connexion en cours",
      statusListening: "À l’écoute",
      statusSpeaking: "Adri s’exprime",
      statusMuted: "Micro coupé",
      statusError: "Erreur de connexion",
      textPlaceholder: "Écrire une question à Adri (FR, EN ou DE)…",
      sendButton: "Envoyer",
      transcriptLabel: "Transcription en direct",
      clearTranscript: "Effacer",
      emptyTranscript:
        "Appuyez sur « Parler avec Adri » pour démarrer une conversation vocale en temps réel.",
      starterLabel: "Questions suggérées",
      starters: [
        "Quel est le rôle d’Adrien chez CMV Médiforce ?",
        "Parlez-moi de ses trois ans chez Decathlon.",
        "Quelle est sa maîtrise de l’allemand et de l’anglais ?",
      ],
      speakerUser: "Vous",
      speakerAdri: "Adri",
    },
    sections: {
      profileTitle: "Synthèse du profil",
      skillsLabel: "Compétences clés",
      languagesLabel: "Langues",
      toolsLabel: "Informatique",
      interestsLabel: "Centres d’intérêt",
      experienceTitle: "Expériences professionnelles",
      educationTitle: "Formation",
      civicTitle: "Engagements & expériences complémentaires",
    },
    profile: {
      summary:
        "Étudiant en Master 2 à l’ESCE, spécialisé en Management et Ingénierie d’Affaires, Adrien développe ses compétences commerciales au sein de CMV Médiforce – BNP Paribas Leasing Solutions. Son parcours associe relation client, conseil, développement commercial et gestion opérationnelle, acquis notamment chez Decathlon. Il est reconnu pour son adaptabilité, sa persévérance et son sens du collectif.",
      skills: [
        "Développement commercial",
        "Relation client",
        "Négociation",
        "Conseil",
        "Analyse des besoins",
        "Solutions de financement",
        "Gestion de projet",
        "Animation commerciale",
        "Coordination d’équipe",
      ],
      languages: "Français (maternel) · Allemand (B1) · Anglais (B1)",
      tools: "Pack Office · Wix · WordPress · Réseaux sociaux",
      interests: "Randonnée et trekking (chemin de Compostelle) · Tennis · Scoutisme",
    },
    experiences: [
      {
        role: "Chargé d’Affaires",
        company: "CMV Médiforce — BNP Paribas Leasing Solutions",
        context: "Alternance · Pôle Commerce et Relation Directe",
        period: "2025 – 2027",
        bullets: [
          "Accompagnement des professionnels de santé libéraux dans leurs projets de financement.",
          "Analyse des besoins et orientation vers des solutions adaptées : crédit-bail, crédit classique et trésorerie.",
          "Suivi commercial et administratif des dossiers : collecte et contrôle des pièces, préparation des demandes de comité.",
          "Relation client, conseil, relances et suivi des demandes de financement.",
        ],
      },
      {
        role: "Vendeur Omnicommerçant",
        company: "Decathlon — Vélizy-Villacoublay",
        context: "Alternance de 3 ans · Rayon Montagne (randonnée, trekking, trail)",
        period: "2022 – 2025",
        bullets: [
          "Accueil, vente et conseils personnalisés ; développement de la relation client omnicanale.",
          "Copilotage du rayon, merchandising et optimisation de la surface de vente.",
          "Gestion des stocks, réassorts, inventaires et réception des marchandises.",
          "Coordination d’équipe lors des temps forts commerciaux et participation aux opérations commerciales.",
        ],
      },
    ],
    education: [
      {
        degree: "Master 1 & Master 2 — Management et Ingénierie d’Affaires",
        institution: "ESCE",
        period: "2025 – 2027",
        detail: "Spécialisation : Management et Ingénierie d’Affaires.",
      },
      {
        degree: "BUT Techniques de Commercialisation",
        institution: "IUT — Université Paris Nanterre",
        period: "2022 – 2025",
        detail: "Spécialisations : marketing, vente et optimisation de l’espace de vente.",
      },
      {
        degree: "Bac Général",
        institution: "Lycée Français Jean Renoir de Munich (Allemagne)",
        period: "2013 – 2021",
        detail: "Spécialités : géopolitique, SES et mathématiques · Mention Assez Bien.",
      },
    ],
    civic: {
      title: "Association des Paralysés de France (APF) — À Fond La Vie",
      period: "2022 – 2025",
      description:
        "Accompagnement de personnes à mobilité réduite lors de séjours solidaires ; coordination de bénévoles et participation à un raid solidaire en stop avec une personne en fauteuil roulant.",
      otherLabel: "Autres expériences",
      otherItems:
        "Entraîneur de tennis jeunes (DJK Munich, Allemagne, 2020) · Ramasseur de balles — Open BMW de Munich (2020)",
    },
    footer: {
      tagline: "Adrien Defontaine · Master 2 Management & Ingénierie d’Affaires",
      viewCv: "Télécharger le CV complet (PDF)",
    },
  },
  en: {
    nav: {
      profile: "Profile",
      experience: "Experience",
      education: "Education",
      contact: "Contact",
      downloadCv: "CV PDF",
    },
    hero: {
      kicker: "Trilingual Voice Assistant · Français · English · Deutsch",
      headline: "Hello, I am Adri, Adrien Defontaine’s voice assistant.",
      subtitle:
        "Speak with me live in English, French, or German to learn about Adrien’s Master’s degree in Management & Business Engineering, his apprenticeship at BNP Paribas Leasing Solutions, and his retail leadership background.",
      voiceSubtitle: "Adri · Masculine & professional voice",
      startVoice: "Speak with Adri",
      connecting: "Connecting…",
      endVoice: "End conversation",
      muteMic: "Mute microphone",
      unmuteMic: "Unmute microphone",
      micUnavailableNote:
        "Microphone unavailable or denied — you can still type below and hear Adri respond in voice.",
      statusReady: "Ready to talk",
      statusConnecting: "Connecting",
      statusListening: "Listening",
      statusSpeaking: "Adri is speaking",
      statusMuted: "Microphone muted",
      statusError: "Connection error",
      textPlaceholder: "Type a question for Adri (EN, FR, or DE)…",
      sendButton: "Send",
      transcriptLabel: "Live transcript",
      clearTranscript: "Clear",
      emptyTranscript:
        "Select “Speak with Adri” to start a real-time trilingual voice conversation.",
      starterLabel: "Suggested prompts",
      starters: [
        "What does Adrien do at CMV Médiforce?",
        "Tell me about his three years at Decathlon.",
        "How did he study in Munich and what languages does he speak?",
      ],
      speakerUser: "You",
      speakerAdri: "Adri",
    },
    sections: {
      profileTitle: "Profile Overview",
      skillsLabel: "Core Competencies",
      languagesLabel: "Languages",
      toolsLabel: "Digital Tools",
      interestsLabel: "Interests",
      experienceTitle: "Professional Experience",
      educationTitle: "Education",
      civicTitle: "Volunteering & Additional Experience",
    },
    profile: {
      summary:
        "A Master 2 student in Management & Business Engineering at ESCE, Adrien builds his commercial expertise at CMV Médiforce – BNP Paribas Leasing Solutions. His background blends client advisory, business development, and operational retail management gained over three years at Decathlon. He is recognized for adaptability, perseverance, and team spirit.",
      skills: [
        "Business development",
        "Client relations",
        "Negotiation",
        "Advisory",
        "Needs analysis",
        "Financing solutions",
        "Project management",
        "Sales animation",
        "Team coordination",
      ],
      languages: "French (native) · German (B1) · English (B1)",
      tools: "Microsoft Office · Wix · WordPress · Social media",
      interests: "Hiking and trekking (Camino de Santiago) · Tennis · Scouting",
    },
    experiences: [
      {
        role: "Account Manager (Chargé d’Affaires)",
        company: "CMV Médiforce — BNP Paribas Leasing Solutions",
        context: "Apprenticeship · Direct Commerce & Client Relations",
        period: "2025 – 2027",
        bullets: [
          "Supporting independent healthcare professionals with tailored equipment and practice financing.",
          "Conducting needs analysis and recommending solutions across leasing, standard credit, and treasury.",
          "Managing commercial and administrative dossiers: document verification and credit committee preparation.",
          "Client advisory, follow-ups, and end-to-end tracking of financing applications.",
        ],
      },
      {
        role: "Omnichannel Sales Advisor",
        company: "Decathlon — Vélizy-Villacoublay",
        context: "3-Year Apprenticeship · Mountain Department (hiking, trekking, trail)",
        period: "2022 – 2025",
        bullets: [
          "Customer welcome, tailored technical advice, and omnichannel relationship management.",
          "Department co-piloting, merchandising, and sales floor optimization.",
          "Inventory management, restocking, stocktakes, and incoming goods handling.",
          "Team coordination during peak commercial seasons and promotional campaigns.",
        ],
      },
    ],
    education: [
      {
        degree: "Master 1 & Master 2 — Management & Business Engineering",
        institution: "ESCE International Business School",
        period: "2025 – 2027",
        detail: "Specialization: Management & Business Engineering.",
      },
      {
        degree: "BUT in Marketing & Commercialization Techniques",
        institution: "IUT — Université Paris Nanterre",
        period: "2022 – 2025",
        detail: "Specializations: marketing, sales, and retail space optimization.",
      },
      {
        degree: "French Baccalaureate (Bac Général)",
        institution: "Lycée Français Jean Renoir, Munich (Germany)",
        period: "2013 – 2021",
        detail: "Tracks: Geopolitics, Economics & Social Sciences, Mathematics · Honours (Mention Assez Bien).",
      },
    ],
    civic: {
      title: "Association des Paralysés de France (APF) — À Fond La Vie",
      period: "2022 – 2025",
      description:
        "Accompanying persons with reduced mobility on solidarity trips, coordinating volunteers, and participating in a solidarity hitchhiking raid alongside a wheelchair user.",
      otherLabel: "Additional Experience",
      otherItems:
        "Youth tennis coach (DJK Munich, Germany, 2020) · Ball kid — BMW Open Munich (2020)",
    },
    footer: {
      tagline: "Adrien Defontaine · Master 2 Management & Business Engineering",
      viewCv: "Download full CV (PDF)",
    },
  },
  de: {
    nav: {
      profile: "Profil",
      experience: "Erfahrung",
      education: "Ausbildung",
      contact: "Kontakt",
      downloadCv: "Lebenslauf PDF",
    },
    hero: {
      kicker: "Dreisprachiger Sprachassistent · Français · English · Deutsch",
      headline: "Guten Tag, ich bin Adri, der Sprachassistent von Adrien.",
      subtitle:
        "Sprechen Sie live auf Deutsch, Französisch oder Englisch mit mir über Adrien Defontaines Werdegang, sein duales Masterstudium bei BNP Paribas Leasing Solutions oder seine Vertriebserfahrung.",
      voiceSubtitle: "Adri · Maskuline & professionelle Stimme",
      startVoice: "Mit Adri sprechen",
      connecting: "Verbindung…",
      endVoice: "Gespräch beenden",
      muteMic: "Mikrofon stummschalten",
      unmuteMic: "Mikrofon aktivieren",
      micUnavailableNote:
        "Mikrofon nicht verfügbar oder abgelehnt — Sie können unten schreiben und Adri antwortet Ihnen direkt per Sprache.",
      statusReady: "Gesprächsbereit",
      statusConnecting: "Verbindung wird hergestellt",
      statusListening: "Hört zu",
      statusSpeaking: "Adri spricht",
      statusMuted: "Mikrofon stumm",
      statusError: "Verbindungsfehler",
      textPlaceholder: "Frage an Adri schreiben (DE, FR oder EN)…",
      sendButton: "Senden",
      transcriptLabel: "Live-Transkript",
      clearTranscript: "Leeren",
      emptyTranscript:
        "Wählen Sie „Mit Adri sprechen“, um ein Echtzeit-Sprachgespräch zu starten.",
      starterLabel: "Beispielfragen",
      starters: [
        "Welche Aufgaben übernimmt Adrien bei CMV Médiforce?",
        "Erzählen Sie mir von seinen drei Jahren bei Decathlon.",
        "Welche Verbindung hat er zu München und welche Sprachen spricht er?",
      ],
      speakerUser: "Sie",
      speakerAdri: "Adri",
    },
    sections: {
      profileTitle: "Kurzprofil",
      skillsLabel: "Kernkompetenzen",
      languagesLabel: "Sprachen",
      toolsLabel: "EDV & Tools",
      interestsLabel: "Interessen",
      experienceTitle: "Berufserfahrung",
      educationTitle: "Ausbildung",
      civicTitle: "Ehrenamt & weitere Erfahrungen",
    },
    profile: {
      summary:
        "Als Master-2-Student im Bereich Management & Business Engineering an der ESCE baut Adrien seine Vertriebskompetenz bei CMV Médiforce – BNP Paribas Leasing Solutions aus. Sein Werdegang verbindet Kundenberatung, Geschäftsentwicklung und operatives Management aus drei Jahren bei Decathlon. Er zeichnet sich durch Anpassungsfähigkeit, Ausdauer und Teamgeist aus.",
      skills: [
        "Geschäftsentwicklung",
        "Kundenbeziehung",
        "Verhandlungsführung",
        "Beratung",
        "Bedarfsanalyse",
        "Finanzierungslösungen",
        "Projektmanagement",
        "Verkaufsförderung",
        "Teamkoordination",
      ],
      languages: "Französisch (Muttersprache) · Deutsch (B1) · Englisch (B1)",
      tools: "Microsoft Office · Wix · WordPress · Soziale Netzwerke",
      interests: "Wandern und Trekking (Jakobsweg) · Tennis · Pfadfinder",
    },
    experiences: [
      {
        role: "Kundenbetreuer / Chargé d’Affaires",
        company: "CMV Médiforce — BNP Paribas Leasing Solutions",
        context: "Duales Studium (Alternance) · Direktvertrieb & Kundenbeziehung",
        period: "2025 – 2027",
        bullets: [
          "Begleitung niedergelassener Gesundheitsfachkräfte bei ihren Finanzierungsprojekten.",
          "Bedarfsanalyse und Beratung zu passenden Lösungen: Leasing, klassischer Kredit und Liquidität.",
          "Kaufmännische und administrative Aktenbearbeitung: Unterlagenprüfung und Vorbereitung der Kreditausschuss-Anträge.",
          "Kundenbetreuung, Beratung, Nachverfolgung und Begleitung der Finanzierungsanfragen.",
        ],
      },
      {
        role: "Omnichannel-Fachberater",
        company: "Decathlon — Vélizy-Villacoublay",
        context: "3-jähriges duales Studium · Bergsportabteilung (Wandern, Trekking, Trail)",
        period: "2022 – 2025",
        bullets: [
          "Kundenempfang, Verkauf und individuelle Fachberatung sowie Omnichannel-Kundenbindung.",
          "Mitsteuerung der Abteilung, Merchandising und Optimierung der Verkaufsfläche.",
          "Bestandsmanagement, Nachbestellungen, Inventuren und Warenannahme.",
          "Teamkoordination bei Verkaufsaktionen und Umsatzspitzen.",
        ],
      },
    ],
    education: [
      {
        degree: "Master 1 & Master 2 — Management & Business Engineering",
        institution: "ESCE",
        period: "2025 – 2027",
        detail: "Schwerpunkt: Management und Business Engineering.",
      },
      {
        degree: "BUT Handels- und Vertriebstechniken",
        institution: "IUT — Université Paris Nanterre",
        period: "2022 – 2025",
        detail: "Schwerpunkte: Marketing, Vertrieb und Verkaufsflächenoptimierung.",
      },
      {
        degree: "Französisches Abitur (Bac Général)",
        institution: "Lycée Français Jean Renoir, München (Deutschland)",
        period: "2013 – 2021",
        detail: "Leistungsfächer: Geopolitik, Wirtschafts- & Sozialwissenschaften, Mathematik · Prädikat „Assez Bien“.",
      },
    ],
    civic: {
      title: "Association des Paralysés de France (APF) — À Fond La Vie",
      period: "2022 – 2025",
      description:
        "Begleitung von Menschen mit eingeschränkter Mobilität bei inklusiven Reisen, Koordination von Ehrenamtlichen sowie Teilnahme an einer solidarischen Tramp-Tour mit einer Person im Rollstuhl.",
      otherLabel: "Weitere Erfahrungen",
      otherItems:
        "Jugend-Tennistrainer (DJK München, Deutschland, 2020) · Ballkind — BMW Open München (2020)",
    },
    footer: {
      tagline: "Adrien Defontaine · Master 2 Management & Business Engineering",
      viewCv: "Vollständigen Lebenslauf laden (PDF)",
    },
  },
};
