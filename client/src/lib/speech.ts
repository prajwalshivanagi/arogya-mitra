// Browser helpers for voice: speech-to-text (Web Speech API) and
// text-to-speech (SpeechSynthesis API). No server calls.

import type { Language } from "../i18n/LanguageContext";

// BCP 47 tags for India.
export const SPEECH_LANG: Record<Language, string> = { en: "en-IN", kn: "kn-IN" };

const SYNTH_LANG: Record<Language, string> = { en: "en-IN", kn: "kn-IN" };

type RecognitionAlternative = { transcript: string; confidence: number };
type RecognitionResult = {
  isFinal: boolean;
  length: number;
  [index: number]: RecognitionAlternative;
};
type RecognitionResultList = { length: number; [index: number]: RecognitionResult };
type RecognitionEvent = { resultIndex: number; results: RecognitionResultList };
type RecognitionErrorEvent = { error: string; message?: string };

export interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: RecognitionErrorEvent) => void) | null;
  onresult: ((event: RecognitionEvent) => void) | null;
}

type RecognitionCtor = new () => SpeechRecognitionLike;

function getRecognitionCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function speechRecognitionSupported(): boolean {
  return getRecognitionCtor() !== null;
}

// Voice input needs a supported browser and a secure page. localhost counts
// as secure; a plain http page on a LAN IP does not.
export type SpeechInputSupport = "ok" | "unsupported" | "insecure";

export function speechInputSupport(): SpeechInputSupport {
  if (typeof window === "undefined") return "unsupported";
  if (!getRecognitionCtor()) return "unsupported";
  if (window.isSecureContext === false) return "insecure";
  return "ok";
}

export function createRecognition(lang: Language): SpeechRecognitionLike | null {
  const Ctor = getRecognitionCtor();
  if (!Ctor) return null;
  const recognition = new Ctor();
  recognition.lang = SPEECH_LANG[lang];
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  return recognition;
}

export function speechSynthesisSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance !== "undefined"
  );
}

// Find a voice for the language. For Kannada, returns null when the device
// has no Kannada voice (reading Kannada text with an English voice sounds wrong).
function pickVoice(lang: Language): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  const tag = SYNTH_LANG[lang].toLowerCase();
  const normal = (code: string) => code.replace("_", "-").toLowerCase();

  const exact = voices.find((voice) => normal(voice.lang) === tag);
  if (exact) return exact;

  const prefix = voices.find((voice) => normal(voice.lang).startsWith(`${lang}-`));
  if (prefix) return prefix;

  if (lang === "kn") return null;

  const anyEnglish = voices.find((voice) => normal(voice.lang).startsWith("en"));
  return anyEnglish ?? null;
}

export type SpeakHandlers = { onEnd?: () => void };

// Read text aloud. Returns false when the device cannot speak this language.
export function speakText(text: string, lang: Language, handlers: SpeakHandlers = {}): boolean {
  if (!speechSynthesisSupported()) return false;
  const synth = window.speechSynthesis;
  const voice = pickVoice(lang);
  if (lang === "kn" && !voice) return false;

  // Remove markdown marks so the voice reads clean sentences.
  const clean = text
    .replace(/[*_#`]/g, "")
    .replace(/^\s*[-•]\s*/gm, "")
    .replace(/\n+/g, ". ")
    .trim();
  if (!clean) return false;

  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.lang = SYNTH_LANG[lang];
  utterance.rate = 0.95;
  utterance.pitch = 1;
  if (voice) utterance.voice = voice;

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    handlers.onEnd?.();
  };
  utterance.onend = finish;
  utterance.onerror = finish;

  // Chrome sometimes drops the first utterance right after cancel(). A tiny
  // delay makes the next one start reliably.
  window.setTimeout(() => {
    try {
      synth.speak(utterance);
    } catch {
      finish();
    }
  }, 60);
  return true;
}

export function stopSpeaking(): void {
  if (speechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}
