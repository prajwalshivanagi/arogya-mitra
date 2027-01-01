import { Router, type Request, type Response } from "express";
import { z } from "zod";
import { getPrisma } from "../lib/prisma.js";
import { requireAuth, type AuthLocals } from "../lib/requireAuth.js";

// Block 9: medicine and check-up reminders for the logged-in user.
export const remindersRouter = Router();

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const reminderTypes = ["medicine", "checkup", "vaccine", "other"] as const;
const repeats = ["daily", "weekly", "monthly", "once"] as const;

const selectReminder = {
  id: true,
  title: true,
  type: true,
  note: true,
  time: true,
  repeat: true,
  active: true,
  lastDoneAt: true,
  createdAt: true,
} as const;

const createSchema = z.object({
  title: z.string().trim().min(1).max(80),
  type: z.enum(reminderTypes).default("medicine"),
  note: z.string().trim().max(200).optional(),
  time: z.string().regex(TIME_RE),
  repeat: z.enum(repeats).default("daily"),
});

const updateSchema = z.object({
  title: z.string().trim().min(1).max(80).optional(),
  type: z.enum(reminderTypes).optional(),
  note: z.string().trim().max(200).nullable().optional(),
  time: z.string().regex(TIME_RE).optional(),
  repeat: z.enum(repeats).optional(),
  active: z.boolean().optional(),
  markDone: z.boolean().optional(),
});

function noDb(res: Response): boolean {
  if (getPrisma()) return false;
  res.status(503).json({
    error: "The database is not set up yet. Add DATABASE_URL to server/.env and restart the server.",
    code: "DB_NOT_CONFIGURED",
  });
  return true;
}

// GET /api/reminders  ->  { reminders: [...] }
remindersRouter.get("/", requireAuth, async (_req: Request, res: Response<unknown, AuthLocals>) => {
  if (noDb(res)) return;
  const db = getPrisma()!;
  try {
    const reminders = await db.healthReminder.findMany({
      where: { userId: res.locals.userId },
      orderBy: [{ active: "desc" }, { time: "asc" }],
      select: selectReminder,
    });
    res.json({ reminders });
  } catch (error) {
    console.error("Could not load reminders:", error);
    res.status(500).json({ error: "Could not load reminders. Please try again.", code: "REMINDERS_FAILED" });
  }
});

// POST /api/reminders  ->  { reminder }
remindersRouter.post("/", requireAuth, async (req: Request, res: Response<unknown, AuthLocals>) => {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please check the reminder details.", code: "INVALID_REMINDER" });
    return;
  }
  if (noDb(res)) return;
  const db = getPrisma()!;
  try {
    const reminder = await db.healthReminder.create({
      data: {
        userId: res.locals.userId,
        title: parsed.data.title,
        type: parsed.data.type,
        note: parsed.data.note ? parsed.data.note : null,
        time: parsed.data.time,
        repeat: parsed.data.repeat,
      },
      select: selectReminder,
    });
    res.status(201).json({ reminder });
  } catch (error) {
    console.error("Could not add reminder:", error);
    res.status(500).json({ error: "Could not save the reminder. Please try again.", code: "REMINDERS_FAILED" });
  }
});

// PATCH /api/reminders/:id  ->  { reminder }
// Edit the reminder, pause or resume it, or mark it as done (markDone: true).
remindersRouter.patch("/:id", requireAuth, async (req: Request, res: Response<unknown, AuthLocals>) => {
  const parsed = updateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please check the reminder details.", code: "INVALID_REMINDER" });
    return;
  }
  if (noDb(res)) return;
  const db = getPrisma()!;
  const userId = res.locals.userId;
  const id = String(req.params.id);

  try {
    const existing = await db.healthReminder.findFirst({ where: { id, userId } });
    if (!existing) {
      res.status(404).json({ error: "This reminder was not found.", code: "REMINDER_NOT_FOUND" });
      return;
    }

    const { markDone, ...fields } = parsed.data;
    const data: {
      title?: string;
      type?: string;
      note?: string | null;
      time?: string;
      repeat?: string;
      active?: boolean;
      lastDoneAt?: Date | null;
    } = {};
    if (fields.title !== undefined) data.title = fields.title;
    if (fields.type !== undefined) data.type = fields.type;
    if (fields.note !== undefined) data.note = fields.note ? fields.note : null;
    if (fields.time !== undefined) data.time = fields.time;
    if (fields.repeat !== undefined) data.repeat = fields.repeat;
    if (fields.active !== undefined) data.active = fields.active;
    if (markDone === true) {
      data.lastDoneAt = new Date();
      // A one-time reminder stops after it is marked as done.
      if (existing.repeat === "once") data.active = false;
    }
    if (markDone === false) data.lastDoneAt = null;

    const reminder = await db.healthReminder.update({ where: { id }, data, select: selectReminder });
    res.json({ reminder });
  } catch (error) {
    console.error("Could not update reminder:", error);
    res.status(500).json({ error: "Could not update the reminder. Please try again.", code: "REMINDERS_FAILED" });
  }
});

// DELETE /api/reminders/:id  ->  { ok: true }
remindersRouter.delete("/:id", requireAuth, async (req: Request, res: Response<unknown, AuthLocals>) => {
  if (noDb(res)) return;
  const db = getPrisma()!;
  try {
    const result = await db.healthReminder.deleteMany({
      where: { id: String(req.params.id), userId: res.locals.userId },
    });
    if (result.count === 0) {
      res.status(404).json({ error: "This reminder was not found.", code: "REMINDER_NOT_FOUND" });
      return;
    }
    res.json({ ok: true });
  } catch (error) {
    console.error("Could not delete reminder:", error);
    res.status(500).json({ error: "Could not delete the reminder. Please try again.", code: "REMINDERS_FAILED" });
  }
});
