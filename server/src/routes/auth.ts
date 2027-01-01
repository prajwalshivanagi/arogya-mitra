import { Router, type Request, type Response } from "express";
import bcrypt from "bcryptjs";
import { Prisma } from "@prisma/client";
import { getPrisma } from "../lib/prisma.js";
import {
  AUTH_COOKIE,
  clearAuthCookie,
  setAuthCookie,
  signAuthToken,
  verifyAuthToken,
} from "../lib/jwt.js";
import { createFailureLimiter } from "../lib/rateLimit.js";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  toFieldErrors,
} from "../validation/auth.js";

const BCRYPT_ROUNDS = 10;

const loginLimiter = createFailureLimiter({ maxFailures: 8, windowMs: 15 * 60 * 1000 });
const resetLimiter = createFailureLimiter({ maxFailures: 6, windowMs: 15 * 60 * 1000 });

// Fields sent to the browser. The password hash never leaves the server.
const publicUserSelect = {
  id: true,
  fullName: true,
  email: true,
  mobile: true,
  state: true,
  district: true,
  taluk: true,
  village: true,
  pincode: true,
  latitude: true,
  longitude: true,
  createdAt: true,
} satisfies Prisma.UserSelect;

function clientKey(req: Request): string {
  return req.ip ?? "unknown";
}

function replyDbNotReady(res: Response): void {
  res.status(503).json({
    error:
      "The database is not set up yet. Add your real DATABASE_URL to server/.env and restart the server.",
    code: "DB_NOT_CONFIGURED",
  });
}

function replyTaken(res: Response, emailTaken: boolean): void {
  res.status(409).json({
    error: emailTaken
      ? "An account with this email already exists."
      : "An account with this mobile number already exists.",
    code: emailTaken ? "EMAIL_TAKEN" : "MOBILE_TAKEN",
    field: emailTaken ? "email" : "mobile",
  });
}

function uniqueTarget(error: Prisma.PrismaClientKnownRequestError): string {
  const target = error.meta?.target;
  if (Array.isArray(target)) return target.join(",");
  return String(target ?? "");
}

export const authRouter = Router();

// POST /api/auth/register
authRouter.post("/register", async (req: Request, res: Response) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please check the form.", fields: toFieldErrors(parsed.error) });
    return;
  }

  const db = getPrisma();
  if (!db) {
    replyDbNotReady(res);
    return;
  }

  const data = parsed.data;

  try {
    const existing = await db.user.findFirst({
      where: { OR: [{ email: data.email }, { mobile: data.mobile }] },
      select: { email: true, mobile: true },
    });
    if (existing) {
      replyTaken(res, existing.email === data.email);
      return;
    }

    const passwordHash = await bcrypt.hash(data.password, BCRYPT_ROUNDS);
    const user = await db.user.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        mobile: data.mobile,
        state: data.state,
        district: data.district,
        taluk: data.taluk,
        village: data.village,
        pincode: data.pincode,
        passwordHash,
        latitude: data.latitude ?? null,
        longitude: data.longitude ?? null,
      },
      select: publicUserSelect,
    });

    setAuthCookie(res, signAuthToken(user.id));
    res.status(201).json({ user });
  } catch (error) {
    // Two requests can pass the check above at the same time. The unique
    // index in the database is the final guard.
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      const target = uniqueTarget(error);
      replyTaken(res, target.includes("email"));
      return;
    }
    throw error;
  }
});

// POST /api/auth/login
authRouter.post("/login", async (req: Request, res: Response) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please check the form.", fields: toFieldErrors(parsed.error) });
    return;
  }

  const db = getPrisma();
  if (!db) {
    replyDbNotReady(res);
    return;
  }

  const key = clientKey(req);
  if (loginLimiter.isBlocked(key)) {
    res.status(429).json({
      error: "Too many login attempts. Please try again after 15 minutes.",
      code: "TOO_MANY_ATTEMPTS",
    });
    return;
  }

  const { email, password } = parsed.data;
  const account = await db.user.findUnique({
    where: { email },
    select: { id: true, passwordHash: true },
  });

  const passwordOk = account ? await bcrypt.compare(password, account.passwordHash) : false;
  if (!account || !passwordOk) {
    loginLimiter.recordFailure(key);
    res.status(401).json({ error: "Invalid email or password.", code: "INVALID_CREDENTIALS" });
    return;
  }

  loginLimiter.reset(key);

  const user = await db.user.findUnique({
    where: { id: account.id },
    select: publicUserSelect,
  });
  if (!user) {
    res.status(401).json({ error: "Invalid email or password.", code: "INVALID_CREDENTIALS" });
    return;
  }

  setAuthCookie(res, signAuthToken(user.id));
  res.json({ user });
});

// POST /api/auth/logout
authRouter.post("/logout", (_req: Request, res: Response) => {
  clearAuthCookie(res);
  res.status(204).end();
});

// GET /api/auth/me
authRouter.get("/me", async (req: Request, res: Response) => {
  const token: unknown = req.cookies?.[AUTH_COOKIE];
  const userId = typeof token === "string" ? verifyAuthToken(token) : null;
  if (!userId) {
    res.status(401).json({ error: "Not logged in.", code: "NOT_LOGGED_IN" });
    return;
  }

  const db = getPrisma();
  if (!db) {
    replyDbNotReady(res);
    return;
  }

  const user = await db.user.findUnique({ where: { id: userId }, select: publicUserSelect });
  if (!user) {
    clearAuthCookie(res);
    res.status(401).json({ error: "Not logged in.", code: "NOT_LOGGED_IN" });
    return;
  }

  res.json({ user });
});

// POST /api/auth/forgot-password
// This project has no email or mobile OTP. To reset the password, the user
// must give the email AND the mobile number saved in the account.
authRouter.post("/forgot-password", async (req: Request, res: Response) => {
  const parsed = forgotPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please check the form.", fields: toFieldErrors(parsed.error) });
    return;
  }

  const db = getPrisma();
  if (!db) {
    replyDbNotReady(res);
    return;
  }

  const key = clientKey(req);
  if (resetLimiter.isBlocked(key)) {
    res.status(429).json({
      error: "Too many attempts. Please try again after 15 minutes.",
      code: "TOO_MANY_ATTEMPTS",
    });
    return;
  }

  const { email, mobile, password } = parsed.data;
  const account = await db.user.findUnique({
    where: { email },
    select: { id: true, mobile: true },
  });

  if (!account || account.mobile !== mobile) {
    resetLimiter.recordFailure(key);
    res.status(400).json({
      error: "The email and mobile number do not match an account.",
      code: "DETAILS_MISMATCH",
    });
    return;
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  await db.user.update({ where: { id: account.id }, data: { passwordHash } });
  resetLimiter.reset(key);
  clearAuthCookie(res);
  res.json({ ok: true });
});
