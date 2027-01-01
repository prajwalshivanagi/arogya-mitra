import { Router, type Request, type Response } from "express";
import { z } from "zod";
import { getPrisma } from "../lib/prisma.js";
import { requireAuth, type AuthLocals } from "../lib/requireAuth.js";
import { createCountLimiter } from "../lib/rateLimit.js";

// Block 10: ASHA Karyakarte. Find ASHA workers by district and taluk, and
// send a help request.
export const ashaRouter = Router();

// Each user can send up to 10 help requests in an hour.
const requestLimiter = createCountLimiter({ max: 10, windowMs: 60 * 60 * 1000 });

const requestSchema = z.object({
  workerId: z.string().trim().min(1).max(40).optional(),
  reason: z.string().trim().min(3, "Please tell us what help you need.").max(300),
});

const selectWorker = {
  id: true,
  name: true,
  phone: true,
  role: true,
  village: true,
  taluk: true,
  district: true,
} as const;

function noDb(res: Response): boolean {
  if (getPrisma()) return false;
  res.status(503).json({
    error: "The database is not set up yet. Add DATABASE_URL to server/.env and restart the server.",
    code: "DB_NOT_CONFIGURED",
  });
  return true;
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

// GET /api/asha/workers?district=Mysuru&taluk=Nanjangud&q=Kalale
// ->  { workers: [...], total }
ashaRouter.get(
  "/workers",
  requireAuth,
  async (req: Request, res: Response<unknown, AuthLocals>) => {
    if (noDb(res)) return;
    const db = getPrisma()!;
    const district = text(req.query.district);
    const taluk = text(req.query.taluk);
    const q = text(req.query.q);

    const where: Record<string, unknown> = {};
    if (district) where.district = { contains: district, mode: "insensitive" };
    if (taluk) where.taluk = { contains: taluk, mode: "insensitive" };
    if (q) {
      where.OR = [
        { name: { contains: q, mode: "insensitive" } },
        { village: { contains: q, mode: "insensitive" } },
        { taluk: { contains: q, mode: "insensitive" } },
      ];
    }

    try {
      const [workers, total, matched] = await Promise.all([
        db.ashaWorker.findMany({
          where,
          orderBy: [{ district: "asc" }, { taluk: "asc" }, { village: "asc" }, { name: "asc" }],
          take: 60,
          select: selectWorker,
        }),
        db.ashaWorker.count(),
        db.ashaWorker.count({ where }),
      ]);
      res.json({ workers, total, matched });
    } catch (error) {
      console.error("Could not load ASHA workers:", error);
      res.status(500).json({ error: "Could not load the ASHA worker list. Please try again.", code: "ASHA_FAILED" });
    }
  },
);

// GET /api/asha/requests  ->  { requests: [...] }  (the user's own requests)
ashaRouter.get("/requests", requireAuth, async (_req: Request, res: Response<unknown, AuthLocals>) => {
  if (noDb(res)) return;
  const db = getPrisma()!;
  try {
    const requests = await db.ashaRequest.findMany({
      where: { userId: res.locals.userId },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: {
        id: true,
        reason: true,
        status: true,
        createdAt: true,
        worker: { select: { name: true, phone: true, village: true, taluk: true, district: true } },
      },
    });
    res.json({ requests });
  } catch (error) {
    console.error("Could not load ASHA requests:", error);
    res.status(500).json({ error: "Could not load your requests. Please try again.", code: "ASHA_FAILED" });
  }
});

// POST /api/asha/requests  ->  { request }  (body: { workerId?, reason })
ashaRouter.post("/requests", requireAuth, async (req: Request, res: Response<unknown, AuthLocals>) => {
  const parsed = requestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please tell us what help you need.", code: "INVALID_REQUEST" });
    return;
  }
  if (noDb(res)) return;
  const db = getPrisma()!;
  const userId = res.locals.userId;

  if (!requestLimiter.tryConsume(userId)) {
    res.status(429).json({
      error: "You sent many requests. Please wait a little and try again.",
      code: "ASHA_RATE_LIMIT",
    });
    return;
  }

  try {
    const { workerId, reason } = parsed.data;
    if (workerId) {
      const worker = await db.ashaWorker.findUnique({ where: { id: workerId }, select: { id: true } });
      if (!worker) {
        res.status(404).json({ error: "This ASHA worker was not found.", code: "WORKER_NOT_FOUND" });
        return;
      }
    }
    const request = await db.ashaRequest.create({
      data: { userId, workerId: workerId ?? null, reason },
      select: {
        id: true,
        reason: true,
        status: true,
        createdAt: true,
        worker: { select: { name: true, phone: true, village: true, taluk: true, district: true } },
      },
    });
    res.status(201).json({ request });
  } catch (error) {
    console.error("Could not save ASHA request:", error);
    res.status(500).json({ error: "Could not send your request. Please try again.", code: "ASHA_FAILED" });
  }
});
