import { env } from "../config/env.js";
import { GeminiError, geminiModels } from "./gemini.js";

// Block 11: health news. Gemini searches the web (Google Search grounding) and
// returns a small list of recent health news items. The server checks the text,
// keeps only safe http(s) links, and the route caches the items in the database.

export type NewsItem = {
  title: string;
  summary: string;
  sourceName: string | null;
  sourceUrl: string;
  publishedAt: string | null;
};

type GroundingChunk = { web?: { uri?: string; title?: string } };

type GeminiNewsResponse = {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> };
    groundingMetadata?: { groundingChunks?: GroundingChunk[] };
    finishReason?: string;
  }>;
  promptFeedback?: { blockReason?: string };
};

function newsPrompt(language: "en" | "kn"): string {
  const where =
    language === "kn"
      ? "Kannada, written in the Kannada script"
      : "simple English";
  return `Search the web for recent health news that is useful for people in rural Karnataka, India.
Pick up to 6 news items from the last 30 days about public health, hospitals, government health schemes, vaccines, outbreaks (like dengue or fever) and health camps in Karnataka or India.

Reply with ONLY a JSON array. No text before or after it, no markdown, no code fences.
Each item must have these keys:
- "title": short headline in ${where}
- "summary": 2 short sentences in ${where}, only facts from the search results
- "sourceName": the name of the news website or publisher
- "sourceUrl": the full https link to the news page
- "publishedAt": the date like "2026-12-20", or null if you do not know it

Rules: only use real links from the search results. Do not give medical advice, medicine names or doses. If you find no good news, reply with [].`;
}

function cleanUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const url = value.trim();
  if (!url.startsWith("http://") && !url.startsWith("https://")) return null;
  if (url.length > 600) return null;
  return url;
}

function cleanDate(value: unknown): string | null {
  if (typeof value !== "string" || value.trim() === "") return null;
  const time = Date.parse(value.trim());
  if (Number.isNaN(time)) return null;
  return new Date(time).toISOString();
}

// Read the JSON array from the model text. Returns [] when it cannot be read.
export function parseNewsItems(
  raw: string,
  chunks: GroundingChunk[] = [],
): NewsItem[] {
  let text = raw.trim();
  // Remove code fences if the model added them.
  text = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  const start = text.indexOf("[");
  const end = text.lastIndexOf("]");
  if (start === -1 || end <= start) return [];

  let data: unknown;
  try {
    data = JSON.parse(text.slice(start, end + 1));
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];

  const fallbackLinks = chunks
    .map((chunk) => ({
      url: cleanUrl(chunk.web?.uri),
      name: typeof chunk.web?.title === "string" ? chunk.web.title.trim().slice(0, 80) : "",
    }))
    .filter((link): link is { url: string; name: string } => link.url !== null);

  const items: NewsItem[] = [];
  for (const entry of data) {
    if (typeof entry !== "object" || entry === null) continue;
    const row = entry as Record<string, unknown>;
    const title = typeof row.title === "string" ? row.title.trim().slice(0, 160) : "";
    const summary = typeof row.summary === "string" ? row.summary.trim().slice(0, 500) : "";
    if (title.length < 4 || summary.length < 10) continue;

    const link = fallbackLinks[items.length] ?? fallbackLinks[0];
    const sourceUrl = cleanUrl(row.sourceUrl) ?? link?.url ?? null;
    if (!sourceUrl) continue;

    const sourceName =
      typeof row.sourceName === "string" && row.sourceName.trim()
        ? row.sourceName.trim().slice(0, 80)
        : link?.name || null;

    items.push({
      title,
      summary,
      sourceName,
      sourceUrl,
      publishedAt: cleanDate(row.publishedAt),
    });
    if (items.length >= 6) break;
  }
  return items;
}

// Ask Gemini (main model, then fallback models) for news with web search on.
export async function fetchHealthNews(language: "en" | "kn"): Promise<NewsItem[]> {
  const key = env.GEMINI_API_KEY?.trim();
  if (!key) {
    throw new GeminiError("AI_NOT_CONFIGURED", "The AI is not set up yet.");
  }

  const models = geminiModels();
  const timeoutMs = env.GEMINI_TIMEOUT_SECONDS * 1000;
  let lastError: GeminiError | null = null;

  for (const model of models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const body = {
      contents: [{ role: "user", parts: [{ text: newsPrompt(language) }] }],
      tools: [{ google_search: {} }],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 1600,
        ...(model.includes("2.5") ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
      },
    };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(timeoutMs),
      });

      if (!response.ok) {
        if (response.status === 429 || response.status >= 500) {
          lastError = new GeminiError("AI_BUSY", "The AI is busy right now.");
        } else {
          lastError = new GeminiError("AI_NOT_CONFIGURED", "The Gemini API key or model name is not valid.");
        }
        console.warn(`Gemini news model "${model}" failed (HTTP ${response.status}).`);
        continue;
      }

      const data = (await response.json()) as GeminiNewsResponse;
      const candidate = data.candidates?.[0];
      const text = (candidate?.content?.parts ?? [])
        .map((part) => part.text ?? "")
        .join("")
        .trim();

      if (!text) {
        lastError = new GeminiError("AI_EMPTY", "The AI did not give news.");
        continue;
      }

      const items = parseNewsItems(text, candidate?.groundingMetadata?.groundingChunks ?? []);
      if (items.length === 0) {
        lastError = new GeminiError("AI_EMPTY", "The AI did not give news.");
        continue;
      }
      return items;
    } catch (error) {
      const name = (error as { name?: string } | null)?.name;
      lastError =
        name === "TimeoutError" || name === "AbortError"
          ? new GeminiError("AI_BUSY", "The AI took too long to answer.")
          : new GeminiError("AI_UNAVAILABLE", "The AI service did not answer.");
      console.warn(`Gemini news model "${model}" failed (${lastError.code}).`);
    }
  }

  throw lastError ?? new GeminiError("AI_UNAVAILABLE", "The AI service did not answer.");
}
