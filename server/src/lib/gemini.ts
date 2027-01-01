import { env } from "../config/env.js";

// Small client for the Google Gemini REST API. The key stays on the server.

export type ChatLanguage = "en" | "kn";
export type ChatTurn = { role: "user" | "model"; text: string };

export class GeminiError extends Error {
  code: string;
  constructor(code: string, message: string) {
    super(message);
    this.name = "GeminiError";
    this.code = code;
  }
}

// True only when a real Gemini key is set. The example value from
// .env.example is treated as "not set" so the error message is clear.
export function isGeminiConfigured(): boolean {
  const key = env.GEMINI_API_KEY?.trim() ?? "";
  if (!key) return false;
  if (key === "your-gemini-api-key" || key.startsWith("your-")) return false;
  return true;
}

// Models to try, in order: the main model first, then the fallback model(s).
// GEMINI_FALLBACK_MODEL can hold one model name or a comma-separated list.
export function geminiModels(): string[] {
  const clean = (name: string) => name.trim().replace(/^models\//, "");
  const fallbacks = env.GEMINI_FALLBACK_MODEL.split(",").map(clean).filter(Boolean);
  return [clean(env.GEMINI_MODEL), ...fallbacks].filter(
    (name, index, all) => name.length > 0 && all.indexOf(name) === index,
  );
}

export function buildSystemPrompt(language: ChatLanguage): string {
  const replyLanguage =
    language === "kn" ? "Kannada, written in the Kannada script" : "simple English";

  return `You are Arogya Mitra, a friendly health information assistant for people in rural Karnataka, India.

Rules you must always follow:
1. Give general health information only. Do not diagnose any illness and do not tell the person which disease they have.
2. Do not prescribe medicines. Never name a medicine and never give a dose. You may say that a doctor, nurse or ASHA worker can advise on treatment.
3. If the person describes an emergency (chest pain, trouble breathing, heavy bleeding, fainting, fits, stroke signs, snake bite, severe burns, labour pain, or a very ill baby), tell them to call 112 or 108 or go to the nearest hospital at once. Say clearly that they must not wait for the AI.
4. Keep the answer short and easy to speak aloud: 2 to 5 short sentences, or at most 4 short bullet points. No headings, no tables, no bold text, no markdown symbols.
5. Reply only in ${replyLanguage}. Use everyday words that a village family can understand.
6. If the question is not about health or care, politely say that you can only help with health and care questions.
7. Never ask for or repeat private details like phone numbers, ID numbers or full names.
8. When it helps, remind the person to talk to a doctor, nurse or ASHA worker for personal advice.`;
}

type GeminiResponse = {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> };
    finishReason?: string;
  }>;
  promptFeedback?: { blockReason?: string };
};

// Ask one model. Throws GeminiError on any failure.
async function askModel(
  model: string,
  key: string,
  message: string,
  language: ChatLanguage,
  history: ChatTurn[],
): Promise<string> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  const body: Record<string, unknown> = {
    systemInstruction: { parts: [{ text: buildSystemPrompt(language) }] },
    contents: [
      ...history.map((turn) => ({ role: turn.role, parts: [{ text: turn.text }] })),
      { role: "user", parts: [{ text: message }] },
    ],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 700,
      // Gemini 2.5 models think first by default. Turn that off so voice
      // answers come faster.
      ...(model.includes("2.5") ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
    },
  };

  const timeoutMs = env.GEMINI_TIMEOUT_SECONDS * 1000;

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (error) {
    const name = (error as { name?: string } | null)?.name;
    if (name === "TimeoutError" || name === "AbortError") {
      throw new GeminiError("AI_BUSY", "The AI took too long to answer. Please try again in a minute.");
    }
    throw new GeminiError(
      "AI_UNAVAILABLE",
      "The AI service did not answer. Check the internet connection and try again.",
    );
  }

  if (!response.ok) {
    if (response.status === 429 || response.status >= 500) {
      throw new GeminiError("AI_BUSY", "The AI is busy right now. Please try again in a minute.");
    }
    if ([400, 401, 403, 404].includes(response.status)) {
      throw new GeminiError(
        "AI_NOT_CONFIGURED",
        "The Gemini API key or model name is not valid. Check GEMINI_API_KEY and GEMINI_MODEL in server/.env.",
      );
    }
    throw new GeminiError("AI_UNAVAILABLE", "The AI service returned an error. Please try again.");
  }

  let data: GeminiResponse;
  try {
    data = (await response.json()) as GeminiResponse;
  } catch {
    throw new GeminiError("AI_UNAVAILABLE", "The AI service sent an answer we could not read.");
  }

  const text = (data.candidates?.[0]?.content?.parts ?? [])
    .map((part) => part.text ?? "")
    .join("")
    .trim();

  if (!text) {
    if (data.promptFeedback?.blockReason || data.candidates?.[0]?.finishReason === "SAFETY") {
      throw new GeminiError("AI_BLOCKED", "The AI could not answer this question.");
    }
    throw new GeminiError("AI_EMPTY", "The AI did not give an answer. Please try again.");
  }

  return text;
}

// Ask the main model. If it is busy, slow or fails, try the fallback model(s)
// in order. Each model gets GEMINI_TIMEOUT_SECONDS seconds.
export async function askGemini(
  message: string,
  language: ChatLanguage,
  history: ChatTurn[],
): Promise<string> {
  const key = env.GEMINI_API_KEY?.trim();
  if (!isGeminiConfigured() || !key) {
    throw new GeminiError(
      "AI_NOT_CONFIGURED",
      "The AI is not set up yet. Add GEMINI_API_KEY to server/.env and restart the server.",
    );
  }

  const models = geminiModels();
  let lastError: GeminiError | null = null;

  for (let index = 0; index < models.length; index += 1) {
    const model = models[index];
    try {
      return await askModel(model, key, message, language, history);
    } catch (error) {
      const failure =
        error instanceof GeminiError
          ? error
          : new GeminiError("AI_UNAVAILABLE", "The AI service did not answer. Check the internet connection and try again.");
      lastError = failure;

      const nextModel = models[index + 1];
      if (nextModel) {
        console.warn(
          `Gemini model "${model}" failed (${failure.code}). Trying fallback model "${nextModel}".`,
        );
      } else {
        console.error(`Gemini model "${model}" failed (${failure.code}). No more models to try.`);
      }
    }
  }

  throw (
    lastError ??
    new GeminiError("AI_UNAVAILABLE", "The AI service did not answer. Check the internet connection and try again.")
  );
}
