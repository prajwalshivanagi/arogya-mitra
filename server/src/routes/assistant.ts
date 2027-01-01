import { Router, type Request, type Response } from "express";
import { z } from "zod";
import { getPrisma } from "../lib/prisma.js";
import { requireAuth, type AuthLocals } from "../lib/requireAuth.js";
import { createCountLimiter } from "../lib/rateLimit.js";
import { askGemini, GeminiError, isGeminiConfigured, type ChatTurn } from "../lib/gemini.js";

export const assistantRouter = Router();

// Each user can send up to 25 questions in 10 minutes.
const chatLimiter = createCountLimiter({ max: 25, windowMs: 10 * 60 * 1000 });

const languageField = z.enum(["en", "kn"]);

const chatSchema = z.object({
  message: z.string().trim().min(2, "Type a question first.").max(600, "The question is too long."),
  language: languageField.default("en"),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "model"]),
        text: z.string().trim().min(1).max(2000),
      }),
    )
    .max(8)
    .optional(),
});

// POST /api/assistant/chat
// Body: { message, language: "en" | "kn", history?: [{ role, text }] }
// Sends the question to Gemini with the health-safety rules, saves the
// question and answer for the health history, and returns the answer.
assistantRouter.post(
  "/chat",
  requireAuth,
  async (req: Request, res: Response<unknown, AuthLocals>) => {
    const parsed = chatSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Please type a question.", code: "INVALID_MESSAGE" });
      return;
    }

    const userId = res.locals.userId;
    if (!chatLimiter.tryConsume(userId)) {
      res.status(429).json({
        error: "You asked many questions. Please wait a few minutes and try again.",
        code: "AI_RATE_LIMIT",
      });
      return;
    }

    const db = getPrisma();
    if (!db) {
      res.status(503).json({
        error:
          "The database is not set up yet. Add your real DATABASE_URL to server/.env and restart the server.",
        code: "DB_NOT_CONFIGURED",
      });
      return;
    }

    if (!isGeminiConfigured()) {
      res.status(503).json({
        error:
          "The AI is not set up yet. Add GEMINI_API_KEY to server/.env and restart the server.",
        code: "AI_NOT_CONFIGURED",
      });
      return;
    }

    const { message, language } = parsed.data;
    const history: ChatTurn[] = parsed.data.history ?? [];

    let answer: string;
    try {
      answer = await askGemini(message, language, history);
    } catch (error) {
      if (error instanceof GeminiError) {
        const status = error.code === "AI_NOT_CONFIGURED" ? 503 : error.code === "AI_BUSY" ? 503 : 502;
        res.status(status).json({ error: error.message, code: error.code });
        return;
      }
      throw error;
    }

    // Save the question and answer for "Health History". If saving fails,
    // the user still gets the answer.
    let saved = true;
    try {
      await db.healthQuery.create({
        data: {
          userId,
          question: message,
          language,
          response: {
            create: { answer, language, source: "gemini" },
          },
        },
      });
    } catch (error) {
      saved = false;
      console.error("Could not save the health query:", error);
    }

    res.json({ answer, language, saved, createdAt: new Date().toISOString() });
  },
);
