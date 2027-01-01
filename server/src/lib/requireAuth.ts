import type { NextFunction, Request, Response } from "express";
import { AUTH_COOKIE, verifyAuthToken } from "./jwt.js";

// The logged-in user id, stored on res.locals by requireAuth.
export type AuthLocals = { userId: string };

// Use on routes that need a logged-in user. The login cookie is checked here.
export function requireAuth(
  req: Request,
  res: Response<unknown, AuthLocals>,
  next: NextFunction,
): void {
  const token: unknown = req.cookies?.[AUTH_COOKIE];
  const userId = typeof token === "string" ? verifyAuthToken(token) : null;
  if (!userId) {
    res.status(401).json({ error: "Not logged in.", code: "NOT_LOGGED_IN" });
    return;
  }
  res.locals.userId = userId;
  next();
}
