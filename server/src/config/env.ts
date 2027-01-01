import 'dotenv/config';
import { z } from 'zod';

// Empty text in .env is treated as "not set", so an empty line does not stop
// the server from starting.
function emptyToUndefined(value: unknown): unknown {
  return typeof value === 'string' && value.trim() === '' ? undefined : value;
}

// The fallback model can be set with any of these names.
const fallbackModel =
  process.env.GEMINI_FALLBACK_MODEL ??
  process.env.GEMINI_MODEL_FALLBACK ??
  process.env.GEMINI_FALLBACK;

// DATABASE_URL and GEMINI_API_KEY are optional here so the server can start
// during setup. Routes return a clear error when a value is missing.
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(5000),
  CLIENT_URL: z.string().url().default('http://localhost:5173'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters long'),
  DATABASE_URL: z.string().min(1).optional(),
  GEMINI_API_KEY: z.string().min(1).optional(),
  // Gemini model name. Change this if Google retires the default model.
  GEMINI_MODEL: z.preprocess(emptyToUndefined, z.string().min(1).default('gemini-2.5-flash')),
  // Fallback model (or a comma-separated list). The server uses it when the
  // main model is busy, slow or not available.
  GEMINI_FALLBACK_MODEL: z.preprocess(emptyToUndefined, z.string().default('')),
  // How long to wait for one Gemini model before trying the next one.
  GEMINI_TIMEOUT_SECONDS: z.preprocess(
    emptyToUndefined,
    z.coerce
      .number()
      .min(5, 'GEMINI_TIMEOUT_SECONDS must be at least 5')
      .max(120, 'GEMINI_TIMEOUT_SECONDS must be at most 120')
      .default(20),
  ),
  // Overpass (OpenStreetMap) endpoint for the nearby hospitals search.
  OVERPASS_URL: z.string().url().default('https://overpass-api.de/api/interpreter'),
});

const parsed = envSchema.safeParse({
  ...process.env,
  GEMINI_FALLBACK_MODEL: fallbackModel,
});

if (!parsed.success) {
  console.error('Invalid environment variables:');
  for (const issue of parsed.error.issues) {
    console.error(`  - ${issue.path.join('.') || '(root)'}: ${issue.message}`);
  }
  process.exit(1);
}

export const env = parsed.data;
