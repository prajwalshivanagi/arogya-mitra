import { PrismaClient } from "@prisma/client";
import { env } from "../config/env.js";

let client: PrismaClient | null = null;

// True only when a real database URL is set. The example value from
// .env.example is treated as "not set" so the error message is clear.
export function isDatabaseConfigured(): boolean {
  const url = env.DATABASE_URL;
  if (!url) return false;
  if (url.includes("user:password@host.neon.tech")) return false;
  return true;
}

export function getPrisma(): PrismaClient | null {
  if (!isDatabaseConfigured()) return null;
  if (!client) {
    client = new PrismaClient({ datasourceUrl: env.DATABASE_URL });
  }
  return client;
}
