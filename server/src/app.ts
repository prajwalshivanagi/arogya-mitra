import express, { type NextFunction, type Request, type Response } from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env.js";
import { authRouter } from "./routes/auth.js";
import { assistantRouter } from "./routes/assistant.js";
import { hospitalsRouter } from "./routes/hospitals.js";
import { remindersRouter } from "./routes/reminders.js";
import { historyRouter } from "./routes/history.js";
import { profileRouter } from "./routes/profile.js";
import { ashaRouter } from "./routes/asha.js";
import { newsRouter } from "./routes/news.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.CLIENT_URL,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: "1mb" }));
  app.use(cookieParser());

  // Health check
  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({
      status: "ok",
      service: "arogya-mitra-api",
      time: new Date().toISOString(),
    });
  });

  // Auth: register, login, logout, me, forgot password
  app.use("/api/auth", authRouter);

  // Voice assistant: Gemini chat with health-safety rules
  app.use("/api/assistant", assistantRouter);

  // Nearby hospitals and clinics (OpenStreetMap Overpass)
  app.use("/api/hospitals", hospitalsRouter);

  // Block 9: health reminders and health history
  app.use("/api/reminders", remindersRouter);
  app.use("/api/history", historyRouter);

  // Block 10: health profile and ASHA workers
  app.use("/api/profile", profileRouter);
  app.use("/api/asha", ashaRouter);

  // Block 11: health news (Gemini web search, cached in the database)
  app.use("/api/news", newsRouter);

  // 404 handler
  app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: "Not found" });
  });

  // Error handler
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (typeof err === "object" && err !== null && (err as { type?: string }).type === "entity.parse.failed") {
      res.status(400).json({ error: "The request body is not valid JSON." });
      return;
    }
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  });

  return app;
}
