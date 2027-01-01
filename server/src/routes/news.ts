import { Router, type Request, type Response } from "express";
import { getPrisma } from "../lib/prisma.js";
import { requireAuth, type AuthLocals } from "../lib/requireAuth.js";
import { GeminiError, isGeminiConfigured } from "../lib/gemini.js";
import { fetchHealthNews } from "../lib/news.js";

// Block 11: health news. Gemini searches the web for fresh health news. The
// items are cached in the HealthNews table for 6 hours so every page open does
// not call Gemini. If Gemini fails, the last saved items are shown.
export const newsRouter = Router();

const FRESH_MS = 6 * 60 * 60 * 1000;
const RETRY_AFTER_MS = 10 * 60 * 1000;
const lastAttempt = new Map<string, number>();

type Language = "en" | "kn";

function readLanguage(value: unknown): Language {
  return value === "kn" ? "kn" : "en";
}

function noDb(res: Response): boolean {
  if (getPrisma()) return false;
  res.status(503).json({
    error: "The database is not set up yet. Add DATABASE_URL to server/.env and restart the server.",
    code: "DB_NOT_CONFIGURED",
  });
  return true;
}

type NewsRow = {
  id: string;
  title: string;
  summary: string;
  sourceName: string | null;
  sourceUrl: string;
  publishedAt: Date | null;
  createdAt: Date;
};

function toReplyItems(rows: NewsRow[]) {
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    summary: row.summary,
    sourceName: row.sourceName,
    sourceUrl: row.sourceUrl,
    publishedAt: row.publishedAt,
    fetchedAt: row.createdAt,
  }));
}

// GET /api/news?language=en  ->  { items: [...], cached: boolean, fetchedAt }
newsRouter.get("/", requireAuth, async (req: Request, res: Response<unknown, AuthLocals>) => {
  if (noDb(res)) return;
  const db = getPrisma()!;
  const language = readLanguage(req.query.language);

  async function cachedItems(): Promise<NewsRow[]> {
    return db.healthNews.findMany({
      where: { language },
      orderBy: { createdAt: "desc" },
      take: 8,
    });
  }

  try {
    let cached = await cachedItems();
    if (cached.length > 0 && Date.now() - cached[0].createdAt.getTime() < FRESH_MS) {
      res.json({ items: toReplyItems(cached), cached: true, fetchedAt: cached[0].createdAt });
      return;
    }

    if (!isGeminiConfigured()) {
      if (cached.length > 0) {
        res.json({ items: toReplyItems(cached), cached: true, fetchedAt: cached[0].createdAt });
        return;
      }
      res.status(503).json({
        error: "The AI is not set up yet. Add GEMINI_API_KEY to server/.env and restart the server.",
        code: "AI_NOT_CONFIGURED",
      });
      return;
    }

    const last = lastAttempt.get(language) ?? 0;
    if (Date.now() - last < RETRY_AFTER_MS) {
      if (cached.length > 0) {
        res.json({ items: toReplyItems(cached), cached: true, fetchedAt: cached[0].createdAt });
        return;
      }
      res.status(503).json({
        error: "The AI is busy right now. Please try again in a minute.",
        code: "AI_BUSY",
      });
      return;
    }
    lastAttempt.set(language, Date.now());

    let items;
    try {
      items = await fetchHealthNews(language);
    } catch (error) {
      lastAttempt.delete(language);
      if (cached.length === 0) {
        const code = error instanceof GeminiError ? error.code : "AI_UNAVAILABLE";
        const status = code === "AI_NOT_CONFIGURED" ? 503 : code === "AI_BUSY" ? 503 : 502;
        res.status(status).json({
          error: error instanceof Error ? error.message : "The AI service did not answer.",
          code,
        });
        return;
      }
      cached = await cachedItems();
      res.json({ items: toReplyItems(cached), cached: true, fetchedAt: cached[0].createdAt });
      return;
    }

    await db.healthNews.deleteMany({ where: { language } });
    await db.healthNews.createMany({
      data: items.map((item) => ({
        title: item.title,
        summary: item.summary,
        sourceName: item.sourceName,
        sourceUrl: item.sourceUrl,
        language,
        publishedAt: item.publishedAt ? new Date(item.publishedAt) : null,
      })),
    });
    const fresh = await cachedItems();
    res.json({ items: toReplyItems(fresh), cached: false, fetchedAt: fresh[0]?.createdAt ?? new Date() });
  } catch (error) {
    console.error("Could not load news:", error);
    res.status(500).json({ error: "Could not load health news. Please try again.", code: "NEWS_FAILED" });
  }
});
