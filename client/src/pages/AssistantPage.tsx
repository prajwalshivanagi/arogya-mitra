import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import AppHeader from "../components/AppHeader";
import Icon from "../components/icons";
import Orb, { type OrbState } from "../components/Orb";
import { useLanguage, type Language } from "../i18n/LanguageContext";
import { appCopy, type AppCopy } from "../i18n/appCopy";
import { ApiError, apiRequest } from "../lib/api";
import {
  createRecognition,
  speechInputSupport,
  speechSynthesisSupported,
  speakText,
  stopSpeaking,
  type SpeechRecognitionLike,
} from "../lib/speech";

type ChatMessage = { id: string; role: "user" | "bot"; text: string };

// Short notice shown under the voice button (microphone or voice problems).
type NoticeKey =
  | "noVoice"
  | "micDenied"
  | "noSpeech"
  | "micNetwork"
  | "micMissing"
  | "micLang"
  | "micError";

function newId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function describeError(error: unknown, copy: AppCopy): string {
  if (!(error instanceof ApiError)) return copy.errors.generic;
  switch (error.code) {
    case "AI_NOT_CONFIGURED":
      return copy.errors.aiNotConfigured;
    case "AI_BUSY":
      return copy.errors.aiBusy;
    case "AI_UNAVAILABLE":
      return copy.errors.aiUnavailable;
    case "AI_BLOCKED":
      return copy.errors.aiBlocked;
    case "AI_EMPTY":
      return copy.errors.aiEmpty;
    case "AI_RATE_LIMIT":
      return copy.errors.aiRateLimit;
    case "DB_NOT_CONFIGURED":
      return copy.errors.dbNotConfigured;
    case "NOT_LOGGED_IN":
      return copy.errors.session;
    case "NETWORK":
      return copy.errors.network;
    default:
      return copy.errors.generic;
  }
}

// Voice assistant page: Web Speech API for listening, Gemini (through our
// server) for the answer, and SpeechSynthesis for reading the answer aloud.
export default function AssistantPage() {
  const { lang } = useLanguage();
  const a = appCopy[lang].assistant;

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [interim, setInterim] = useState("");
  const [orbState, setOrbState] = useState<OrbState>("idle");
  const [notice, setNotice] = useState<NoticeKey | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [voiceOn, setVoiceOn] = useState(true);

  const [micSupport] = useState(() => speechInputSupport());
  const [canSpeak] = useState(() => speechSynthesisSupported());
  const canListen = micSupport === "ok";

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const draftRef = useRef("");
  const sendLockRef = useRef(false);
  const speakSeqRef = useRef(0);
  const langRef = useRef<Language>(lang);
  const voiceOnRef = useRef(true);
  const historyRef = useRef<ChatMessage[]>([]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  useEffect(() => {
    voiceOnRef.current = voiceOn;
  }, [voiceOn]);

  useEffect(() => {
    historyRef.current = messages;
  }, [messages]);

  // Keep the newest message in view.
  useEffect(() => {
    if (messages.length === 0) return;
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, orbState]);

  // Stop the microphone and the voice when leaving the page.
  useEffect(
    () => () => {
      speakSeqRef.current += 1;
      stopSpeaking();
      const recognition = recognitionRef.current;
      if (recognition) {
        try {
          recognition.abort();
        } catch {
          // Already stopped.
        }
      }
    },
    [],
  );

  const stopVoice = useCallback(() => {
    speakSeqRef.current += 1;
    stopSpeaking();
    setOrbState((state) => (state === "speaking" ? "idle" : state));
  }, []);

  const speakAnswer = useCallback((text: string, replyLang: Language) => {
    if (!speechSynthesisSupported()) {
      setOrbState("idle");
      return;
    }
    const seq = ++speakSeqRef.current;
    const started = speakText(text, replyLang, {
      onEnd: () => {
        if (seq === speakSeqRef.current) {
          setOrbState((state) => (state === "speaking" ? "idle" : state));
        }
      },
    });
    if (!started) {
      setOrbState("idle");
      if (replyLang === "kn") setNotice("noVoice");
      return;
    }
    setOrbState("speaking");
  }, []);

  const sendMessage = useCallback(
    async (raw: string) => {
      const question = raw.trim().replace(/\s+/g, " ");
      if (question.length < 2 || sendLockRef.current) return;

      sendLockRef.current = true;
      speakSeqRef.current += 1;
      stopSpeaking();
      setInput("");
      setInterim("");
      setError(null);
      setNotice(null);
      setMessages((prev) => [...prev, { id: newId(), role: "user", text: question }]);
      setOrbState("thinking");

      const replyLang = langRef.current;
      const history = historyRef.current.slice(-6).map((message) => ({
        role: message.role === "user" ? ("user" as const) : ("model" as const),
        text: message.text,
      }));

      try {
        const data = await apiRequest<{ answer: string }>("/api/assistant/chat", {
          body: { message: question, language: replyLang, history },
        });
        sendLockRef.current = false;
        setMessages((prev) => [...prev, { id: newId(), role: "bot", text: data.answer }]);
        if (voiceOnRef.current) {
          speakAnswer(data.answer, replyLang);
        } else {
          setOrbState("idle");
        }
      } catch (err) {
        sendLockRef.current = false;
        setOrbState("idle");
        setError(describeError(err, appCopy[langRef.current]));
      }
    },
    [speakAnswer],
  );

  const stopListening = () => {
    const recognition = recognitionRef.current;
    if (recognition) {
      try {
        recognition.stop();
      } catch {
        // Already stopped.
      }
    }
  };

  // Ask the browser to listen. If Chrome cannot listen in Kannada on this
  // device, it retries once with English (India) and tells the user.
  const startListening = (fallbackToEnglish = false) => {
    if (sendLockRef.current) return;
    speakSeqRef.current += 1;
    stopSpeaking();
    setError(null);
    setInput("");
    setInterim("");
    draftRef.current = "";

    const targetLang: Language = fallbackToEnglish ? "en" : langRef.current;

    const recognition = createRecognition(targetLang);
    if (!recognition) {
      setNotice("micError");
      return;
    }
    setNotice(null);
    recognitionRef.current = recognition;

    // Keep the words that are on screen so a quick stop does not lose them.
    let liveText = "";
    let retryInEnglish = false;

    recognition.onresult = (event) => {
      let finalText = draftRef.current;
      let interimText = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const text = result[0]?.transcript ?? "";
        if (result.isFinal) finalText += text;
        else interimText += text;
      }
      draftRef.current = finalText;
      liveText = `${finalText}${interimText}`.trim();
      setInterim(liveText);
    };

    recognition.onerror = (event) => {
      const code = event.error;
      if (code === "aborted") return;
      draftRef.current = "";
      liveText = "";
      setInterim("");
      if (code === "language-not-supported" && targetLang === "kn") {
        // The browser could not listen in Kannada. Try English (India) once.
        retryInEnglish = true;
        return;
      }
      if (code === "not-allowed" || code === "service-not-allowed") setNotice("micDenied");
      else if (code === "no-speech") setNotice("noSpeech");
      else if (code === "network") setNotice("micNetwork");
      else if (code === "audio-capture") setNotice("micMissing");
      else setNotice("micError");
    };

    recognition.onend = () => {
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      if (retryInEnglish) {
        retryInEnglish = false;
        startListening(true);
        setNotice("micLang");
        return;
      }
      setOrbState((state) => (state === "listening" ? "idle" : state));
      const spoken = draftRef.current.trim() || liveText;
      draftRef.current = "";
      liveText = "";
      setInterim("");
      if (spoken) void sendMessage(spoken);
    };

    try {
      recognition.start();
      setOrbState("listening");
    } catch {
      recognitionRef.current = null;
      setOrbState("idle");
      setNotice("micError");
    }
  };

  const toggleMic = () => {
    if (orbState === "listening") {
      stopListening();
    } else if (orbState !== "thinking") {
      startListening();
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const newChat = () => {
    stopListening();
    speakSeqRef.current += 1;
    stopSpeaking();
    setMessages([]);
    setInput("");
    setInterim("");
    setError(null);
    setNotice(null);
    setOrbState("idle");
  };

  const handleVoiceToggle = (checked: boolean) => {
    setVoiceOn(checked);
    voiceOnRef.current = checked;
    if (!checked) stopVoice();
  };

  const listening = orbState === "listening";
  const thinking = orbState === "thinking";

  return (
    <div className="page-bg min-h-screen font-sans text-night">
      <AppHeader active="assistant" />

      <main className="mx-auto w-full max-w-4xl px-5 py-6 sm:py-9">
        {/* ===== Voice panel ===== */}
        <section className="relative overflow-hidden rounded-[2.25rem] border border-white bg-linear-to-b from-[#eef7ff] via-[#d9ecff] to-[#bfe0ff] px-5 pt-6 pb-7 shadow-[0_30px_60px_-36px_rgba(30,100,210,0.55)] sm:px-8 sm:pt-7 sm:pb-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,255,255,0.9),rgba(140,200,255,0.35)_55%,transparent_100%)] blur-2xl"
          />

          <div className="relative flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white bg-white/80 px-3.5 py-1.5 text-xs font-bold tracking-wide text-brand-deep shadow-[0_8px_18px_-12px_rgba(20,60,130,0.45)]">
              <Icon name="mic" className="h-3.5 w-3.5" />
              {a.tag}
            </span>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={newChat}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white bg-white/80 px-4 text-[13px] font-semibold text-night transition hover:text-brand-deep"
              >
                <Icon name="plus" className="h-3.5 w-3.5" />
                {a.newChat}
              </button>
            )}
          </div>

          <div className="relative mt-4 flex flex-col items-center text-center sm:mt-5">
            <h1 className="max-w-2xl text-[2rem] leading-tight font-extrabold tracking-tight text-night sm:text-5xl">
              {a.title}
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink sm:text-base">
              {a.sub}
            </p>

            <div className="mt-4 sm:mt-6">
              <button
                type="button"
                onClick={toggleMic}
                disabled={thinking}
                aria-label={listening ? a.listening : a.speak}
                aria-pressed={listening}
                className="orb-btn cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
              >
                <span className="sm:hidden">
                  <Orb state={orbState} size={176} />
                </span>
                <span className="hidden sm:block">
                  <Orb state={orbState} size={220} />
                </span>
              </button>
            </div>

            {canListen ? (
              <button
                type="button"
                onClick={toggleMic}
                disabled={thinking}
                aria-pressed={listening}
                className={`mt-10 inline-flex h-13 cursor-pointer items-center gap-2.5 rounded-full px-7 text-[15px] font-bold text-white transition disabled:cursor-not-allowed disabled:opacity-60 sm:mt-12 ${
                  listening
                    ? "bg-night shadow-[0_18px_34px_-14px_rgba(12,26,51,0.8)]"
                    : "bg-brand shadow-[0_18px_34px_-12px_rgba(36,120,230,0.95)] hover:bg-brand-deep"
                }`}
              >
                <Icon name={listening ? "close" : "mic"} className="h-5 w-5" />
                {listening ? a.listening : a.speak}
              </button>
            ) : (
              <p className="mt-9 max-w-md rounded-2xl border border-white bg-white/80 px-4 py-3 text-[13px] leading-relaxed text-ink">
                {micSupport === "insecure" ? a.voiceInsecure : a.voiceUnsupported}
              </p>
            )}

            <p className="mt-3 max-w-md text-xs leading-relaxed font-medium text-ink">
              {a.voiceUses}
            </p>

            {canSpeak && (
              <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-ink">
                <input
                  type="checkbox"
                  checked={voiceOn}
                  onChange={(event) => handleVoiceToggle(event.target.checked)}
                  className="h-4 w-4 cursor-pointer accent-[#3a92f5]"
                />
                {a.answersAloud}
              </label>
            )}

            <div
              role="status"
              aria-live="polite"
              className="mt-3 flex min-h-7 flex-wrap items-center justify-center gap-2 text-sm font-semibold text-brand-deep"
            >
              {listening && interim && (
                <span className="rounded-full bg-white/85 px-4 py-1 text-night">{interim}</span>
              )}
              {thinking && (
                <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1">
                  <span className="typing-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  {a.thinking}
                </span>
              )}
              {orbState === "speaking" && (
                <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1">
                  {a.speaking}
                  <button
                    type="button"
                    onClick={stopVoice}
                    className="cursor-pointer rounded-full bg-night px-3 py-1 text-xs font-bold text-white transition hover:bg-brand-deep"
                  >
                    {a.stopVoice}
                  </button>
                </span>
              )}
            </div>

            {notice && (
              <p
                role="alert"
                className="mt-2 max-w-md rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800"
              >
                {a[notice]}
              </p>
            )}
          </div>
        </section>

        {/* ===== Chat panel ===== */}
        <section className="mt-5 rounded-3xl border border-white bg-white/85 p-4 shadow-[0_24px_50px_-34px_rgba(30,90,180,0.5)] backdrop-blur-sm sm:p-6">
          {messages.length === 0 && !thinking ? (
            <div>
              <p className="text-[15px] font-semibold text-night">{a.greeting}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {a.suggestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => void sendMessage(question)}
                    className="cursor-pointer rounded-full border border-line bg-white px-4 py-2 text-left text-sm font-medium text-night transition hover:border-brand/50 hover:text-brand-deep"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div
              role="log"
              aria-live="polite"
              aria-label={a.tag}
              className="flex max-h-[46vh] min-h-[120px] flex-col gap-3 overflow-y-auto pr-1 sm:max-h-[420px]"
            >
              {messages.map((message) =>
                message.role === "user" ? (
                  <div key={message.id} className="flex justify-end">
                    <div className="max-w-[86%] rounded-2xl rounded-br-md bg-brand px-4 py-3 text-[15px] leading-relaxed text-white shadow-[0_14px_26px_-18px_rgba(36,120,230,0.9)]">
                      <span className="mb-1 block text-xs font-semibold text-white/80">
                        {a.you}
                      </span>
                      <p className="whitespace-pre-line">{message.text}</p>
                    </div>
                  </div>
                ) : (
                  <div key={message.id} className="flex justify-start">
                    <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-line bg-mist/80 px-4 py-3 text-[15px] leading-relaxed text-night">
                      <div className="mb-1 flex items-center justify-between gap-3">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-brand-deep">
                          <span className="grid h-5 w-5 place-items-center rounded-full bg-brand text-white">
                            <Icon name="mic" className="h-3 w-3" />
                          </span>
                          {a.bot}
                        </span>
                        {canSpeak && (
                          <button
                            type="button"
                            onClick={() => speakAnswer(message.text, langRef.current)}
                            aria-label={a.replay}
                            title={a.replay}
                            className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border border-line bg-white text-brand-deep transition hover:bg-brand hover:text-white"
                          >
                            <Icon name="volume" className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      <p className="whitespace-pre-line">{message.text}</p>
                    </div>
                  </div>
                ),
              )}

              {thinking && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md border border-line bg-mist/80 px-4 py-3">
                    <span className="typing-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </span>
                  </div>
                </div>
              )}

              <div ref={endRef} aria-hidden="true" />
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="mt-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            >
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-4 flex items-center gap-2">
            <label htmlFor="assistant-input" className="sr-only">
              {a.inputPlaceholder}
            </label>
            <input
              id="assistant-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={a.inputPlaceholder}
              maxLength={600}
              autoComplete="off"
              disabled={thinking}
              className="h-12 min-w-0 flex-1 rounded-full border border-line bg-white px-5 text-[15px] text-night outline-none placeholder:text-ink/50 focus:border-brand focus:ring-4 focus:ring-brand/15 disabled:opacity-70"
            />
            <button
              type="submit"
              disabled={thinking || input.trim().length < 2}
              aria-label={a.send}
              className="inline-flex h-12 shrink-0 cursor-pointer items-center gap-2 rounded-full bg-brand px-5 text-sm font-bold text-white shadow-pill transition hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Icon name="send" className="h-4.5 w-4.5" />
              <span className="hidden sm:inline">{a.send}</span>
            </button>
          </form>

          <p className="mt-3 text-xs leading-relaxed text-ink">{a.disclaimer}</p>
        </section>
      </main>
    </div>
  );
}
