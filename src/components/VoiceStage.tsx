import { FormEvent, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Loader2,
  Mic,
  MicOff,
  PhoneOff,
  Send,
  Volume2,
} from "lucide-react";
import type { LocalizedContent, SupportedLang } from "../data/adrienProfile";
import { useAdriLive, type VoiceSessionStatus } from "../hooks/useAdriLive";

interface VoiceStageProps {
  lang: SupportedLang;
  content: LocalizedContent["hero"];
}

function getStatusDisplay(
  status: VoiceSessionStatus,
  content: LocalizedContent["hero"]
) {
  switch (status) {
    case "connecting":
      return {
        label: content.statusConnecting,
        Icon: Loader2,
        spin: true,
      };
    case "listening":
      return {
        label: content.statusListening,
        Icon: Mic,
        spin: false,
      };
    case "speaking":
      return {
        label: content.statusSpeaking,
        Icon: Volume2,
        spin: false,
      };
    case "muted":
      return {
        label: content.statusMuted,
        Icon: MicOff,
        spin: false,
      };
    case "error":
      return {
        label: content.statusError,
        Icon: AlertCircle,
        spin: false,
      };
    default:
      return {
        label: content.statusReady,
        Icon: Mic,
        spin: false,
      };
  }
}

export function VoiceStage({ lang, content }: VoiceStageProps) {
  const {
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
  } = useAdriLive(lang);

  const [draft, setDraft] = useState("");
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);

  const isSessionActive =
    status === "listening" || status === "speaking" || status === "muted";
  const isConnecting = status === "connecting";

  useEffect(() => {
    if (transcriptEndRef.current) {
      transcriptEndRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [transcript]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setDraft("");
    await sendTextMessage(trimmed);
  };

  const handleStarterClick = async (prompt: string) => {
    await sendTextMessage(prompt);
  };

  const statusDisplay = getStatusDisplay(status, content);
  const StatusIcon = statusDisplay.Icon;

  // Compute smooth compositor transforms for the acoustic crest
  const outerScale = isSessionActive ? 1 + audioLevel * 0.24 : 1;
  const innerScale = isSessionActive ? 1 + audioLevel * 0.12 : 1;
  const ringOpacity = isSessionActive ? 0.2 + audioLevel * 0.45 : 0.08;

  return (
    <div className="mt-10 bg-white/80 border border-[#E6DFD3] rounded-2xl p-6 sm:p-8 lg:p-10">
      {/* Top interactive console row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#E6DFD3]">
        {/* Left: Acoustic Crest + Live Status */}
        <div className="flex items-center gap-6">
          <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-[#1E3A2F] transition-transform duration-150 ease-out"
              style={{
                transform: `scale(${outerScale})`,
                opacity: ringOpacity,
              }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-2 rounded-full bg-[#F3EEE5] transition-transform duration-150 ease-out"
              style={{
                transform: `scale(${innerScale})`,
              }}
            />
            <button
              type="button"
              onClick={() => (isSessionActive ? disconnect() : connect())}
              disabled={isConnecting}
              aria-label={isSessionActive ? content.endVoice : content.startVoice}
              className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A2F] cursor-pointer disabled:opacity-60 ${
                isSessionActive
                  ? "bg-[#1E3A2F] text-[#FAF7F2] hover:bg-[#152B22]"
                  : "bg-[#1A1917] text-[#FAF7F2] hover:bg-[#1E3A2F]"
              }`}
            >
              {isConnecting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : isSessionActive ? (
                <Volume2 className="w-5 h-5" />
              ) : (
                <Mic className="w-5 h-5" />
              )}
            </button>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#5C574F]">
              <StatusIcon
                className={`w-3.5 h-3.5 shrink-0 ${
                  statusDisplay.spin ? "animate-spin" : ""
                } ${status === "error" ? "text-[#9B2C2C]" : "text-[#1E3A2F]"}`}
              />
              <span className={status === "error" ? "text-[#9B2C2C]" : ""}>
                {statusDisplay.label}
              </span>
              <span aria-hidden="true" className="text-[#C7BEB0]">
                ·
              </span>
              <span className="text-[#8A8377] font-normal">Adri · FR / EN / DE</span>
            </div>

            <p className="mt-1.5 font-serif-display text-2xl sm:text-[1.65rem] leading-snug text-[#1A1917]">
              {content.voiceSubtitle}
            </p>

            {/* Acoustic bars driven by real audioLevel */}
            <div
              aria-hidden="true"
              className="mt-3 flex items-center gap-1 h-4"
            >
              {[0.45, 0.75, 1, 0.85, 0.6, 0.9, 0.5, 0.7, 0.4].map((weight, idx) => {
                const heightScale = isSessionActive
                  ? Math.max(0.2, Math.min(1, 0.2 + audioLevel * weight * 1.1))
                  : 0.2;
                return (
                  <span
                    key={idx}
                    className="w-0.5 h-4 rounded-full bg-[#1E3A2F] origin-center transition-transform duration-100"
                    style={{
                      transform: `scaleY(${heightScale})`,
                      opacity: isSessionActive ? 0.35 + audioLevel * 0.65 : 0.2,
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Primary Voice Action + Mute Toggle */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {isSessionActive && micAvailable && (
            <button
              type="button"
              onClick={toggleMute}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] text-[#1A1917] hover:bg-[#F3EEE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A2F]"
            >
              {isMuted ? (
                <>
                  <MicOff className="w-4 h-4 text-[#5C574F]" />
                  <span>{content.unmuteMic}</span>
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4 text-[#1E3A2F]" />
                  <span>{content.muteMic}</span>
                </>
              )}
            </button>
          )}

          {isSessionActive ? (
            <button
              type="button"
              onClick={disconnect}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-[#1A1917] text-[#FAF7F2] hover:bg-[#32302C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1917]"
            >
              <PhoneOff className="w-4 h-4" />
              <span>{content.endVoice}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => connect()}
              disabled={isConnecting}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium rounded-lg bg-[#1E3A2F] text-[#FAF7F2] hover:bg-[#152B22] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A2F]"
            >
              {isConnecting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
              <span>{isConnecting ? content.connecting : content.startVoice}</span>
            </button>
          )}
        </div>
      </div>

      {/* Notices if mic unavailable or error */}
      {!micAvailable && isSessionActive && (
        <p className="mt-4 text-xs text-[#5C574F] leading-relaxed">
          {content.micUnavailableNote}
        </p>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 text-sm text-[#9B2C2C] bg-[#FDF4F4] border border-[#F1D5D5] rounded-lg px-4 py-3"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Live Transcript Stream */}
      <div className="pt-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-[#8A8377]">
            {content.transcriptLabel}
          </span>
          {transcript.length > 0 && (
            <button
              type="button"
              onClick={clearTranscript}
              className="text-xs text-[#5C574F] hover:text-[#1A1917] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {content.clearTranscript}
            </button>
          )}
        </div>

        <div className="min-h-[112px] max-h-[240px] overflow-y-auto pr-1 space-y-3">
          {transcript.length === 0 ? (
            <p className="text-sm text-[#8A8377] leading-relaxed py-4">
              {content.emptyTranscript}
            </p>
          ) : (
            transcript.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 text-sm leading-relaxed"
              >
                <span
                  className={`w-16 shrink-0 text-xs font-medium ${
                    item.speaker === "adri" ? "text-[#1E3A2F]" : "text-[#8A8377]"
                  }`}
                >
                  {item.speaker === "adri" ? content.speakerAdri : content.speakerUser}
                </span>
                <p className="text-[#1A1917]">{item.text}</p>
              </div>
            ))
          )}
          <div ref={transcriptEndRef} />
        </div>

        {/* Text Prompt Fallback + Quick Starter Questions */}
        <form onSubmit={handleSubmit} className="mt-5 flex items-center gap-2.5">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={content.textPlaceholder}
            aria-label={content.textPlaceholder}
            className="flex-1 min-w-0 px-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#E6DFD3] rounded-lg text-[#1A1917] placeholder:text-[#8A8377] focus:outline-none focus:border-[#1E3A2F] transition-colors"
          />
          <button
            type="submit"
            disabled={!draft.trim() || isConnecting}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-lg border border-[#E6DFD3] bg-[#FAF7F2] text-[#1A1917] hover:bg-[#F3EEE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A2F]"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{content.sendButton}</span>
          </button>
        </form>

        {/* Suggested prompts as quiet editorial links */}
        <div className="mt-5 pt-4 border-t border-[#E6DFD3]/70 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
          <span className="text-xs text-[#8A8377] shrink-0">
            {content.starterLabel}
          </span>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {content.starters.map((starter) => (
              <button
                key={starter}
                type="button"
                onClick={() => handleStarterClick(starter)}
                disabled={isConnecting}
                className="inline-flex items-center gap-1 text-xs text-[#5C574F] hover:text-[#1E3A2F] underline decoration-[#D4CCC0] hover:decoration-[#1E3A2F] underline-offset-4 transition-colors text-left cursor-pointer disabled:opacity-50"
              >
                <span>{starter}</span>
                <ArrowUpRight className="w-3 h-3 shrink-0 opacity-70" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
