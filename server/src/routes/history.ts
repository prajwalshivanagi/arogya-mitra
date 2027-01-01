import { Router, type Request, type Response } from "express";
import { getPrisma } from "../lib/prisma.js";
import { requireAuth, type AuthLocals } from "../lib/requireAuth.js";

// Block 9: health history. Every question asked to the voice assistant is saved
// with its answer. The user can read the list, delete one item or clear all.
export const historyRouter = Router();

function noDb(res: Response): boolean {
  if (getPrisma()) return false;
  res.status(503).json({
    error: "The database is not set up yet. Add DATABASE_URL to server/.env and restart the server.",
    code: "DB_NOT_CONFIGURED",
  });
  return true;
}

// GET /api/history  ->  { items: [...] }  (newest first, up to 100)
historyRouter.get("/", requireAuth, async (_req: Request, res: Response<unknown, AuthLocals>) => {
  if (noDb(res)) return;
  const db = getPrisma()!;
  try {
    const rows = await db.healthQuery.findMany({
      where: { userId: res.locals.userId },
      orderBy: { createdAt: "desc" },
      take: 100,
      select: {
        id: true,
        question: true,
        language: true,
        createdAt: true,
        response: { select: { answer: true, language: true, createdAt: true } },
      },
    });
    res.json({
      items: rows.map((row) => ({
        id: row.id,
        question: row.question,
        language: row.language,
        createdAt: row.createdAt,
        answer: row.response?.answer ?? null,
        answeredAt: row.response?.createdAt ?? null,
      })),
    });
  } catch (error) {
    console.error("Could not load history:", error);
    res.status(500).json({ error: "Could not load your history. Please try again.", code: "HISTORY_FAILED" });
  }
});

// DELETE /api/history  ->  { deleted: n }  (clears all history for this user)
historyRouter.delete("/", requireAuth, async (_req: Request, res: Response<unknown, AuthLocals>) => {
  if (noDb(res)) return;
  const db = getPrisma()!;
  try {
    const result = await db.healthQuery.deleteMany({ where: { userId: res.locals.userId } });
    res.json({ deleted: result.count });
  } catch (error) {
    console.error("Could not clear history:", error);
    res.status(500).json({ error: "Could not clear your history. Please try again.", code: "HISTORY_FAILED" });
  }
});

// DELETE /api/history/:id  ->  { ok: true }
historyRouter.delete("/:id", requireAuth, async (req: Request, res: Response<unknown, AuthLocals>) => {
  if (noDb(res)) return;
  const db = getPrisma()!;
  try {
    const result = await db.healthQuery.deleteMany({
      where: { id: String(req.params.id), userId: res.locals.userId },
    });
    if (result.count === 0) {
      res.status(404).json({ error: "This item was not found.", code: "HISTORY_NOT_FOUND" });
      return;
    }
    res.json({ ok: true });
  } catch (error) {
    console.error("Could not delete history item:", error);
    res.status(500).json({ error: "Could not delete this item. Please try again.", code: "HISTORY_FAILED" });
  }
});
