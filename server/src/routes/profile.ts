import { Router, type Request, type Response } from "express";
import { z } from "zod";
import { getPrisma } from "../lib/prisma.js";
import { requireAuth, type AuthLocals } from "../lib/requireAuth.js";

// Block 10: My Health Profile. The user can save blood group, allergies,
// conditions, medicines and an emergency contact.
export const profileRouter = Router();

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

// Empty text from the form is stored as null.
function emptyToNull(value: unknown): unknown {
  return typeof value === "string" && value.trim() === "" ? null : value;
}

const profileSchema = z.object({
  bloodGroup: z.preprocess(emptyToNull, z.enum(bloodGroups).nullable()).optional(),
  allergies: z.preprocess(emptyToNull, z.string().trim().max(300).nullable()).optional(),
  conditions: z.preprocess(emptyToNull, z.string().trim().max(300).nullable()).optional(),
  medications: z.preprocess(emptyToNull, z.string().trim().max(300).nullable()).optional(),
  emergencyContactName: z.preprocess(emptyToNull, z.string().trim().max(80).nullable()).optional(),
  emergencyContactPhone: z
    .preprocess(emptyToNull, z.string().trim().regex(/^[6-9]\d{9}$/).nullable())
    .optional(),
});

const selectProfile = {
  bloodGroup: true,
  allergies: true,
  conditions: true,
  medications: true,
  emergencyContactName: true,
  emergencyContactPhone: true,
  updatedAt: true,
} as const;

function noDb(res: Response): boolean {
  if (getPrisma()) return false;
  res.status(503).json({
    error: "The database is not set up yet. Add DATABASE_URL to server/.env and restart the server.",
    code: "DB_NOT_CONFIGURED",
  });
  return true;
}

// GET /api/profile  ->  { profile, user }
profileRouter.get("/", requireAuth, async (_req: Request, res: Response<unknown, AuthLocals>) => {
  if (noDb(res)) return;
  const db = getPrisma()!;
  const userId = res.locals.userId;
  try {
    const [profile, user] = await Promise.all([
      db.healthProfile.findUnique({ where: { userId }, select: selectProfile }),
      db.user.findUnique({
        where: { id: userId },
        select: {
          fullName: true,
          email: true,
          mobile: true,
          state: true,
          district: true,
          taluk: true,
          village: true,
          pincode: true,
        },
      }),
    ]);
    res.json({ profile: profile ?? null, user: user ?? null });
  } catch (error) {
    console.error("Could not load profile:", error);
    res.status(500).json({ error: "Could not load your profile. Please try again.", code: "PROFILE_FAILED" });
  }
});

// PUT /api/profile  ->  { profile }
profileRouter.put("/", requireAuth, async (req: Request, res: Response<unknown, AuthLocals>) => {
  const parsed = profileSchema.safeParse(req.body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const field = issue?.path?.[0] === "emergencyContactPhone" ? "emergencyContactPhone" : undefined;
    res.status(400).json({
      error:
        field === "emergencyContactPhone"
          ? "Enter a 10-digit mobile number that starts with 6, 7, 8 or 9."
          : "Please check the details you typed.",
      code: "INVALID_PROFILE",
      field,
    });
    return;
  }
  if (noDb(res)) return;
  const db = getPrisma()!;
  const userId = res.locals.userId;

  try {
    const user = await db.user.findUnique({ where: { id: userId }, select: { id: true } });
    if (!user) {
      res.status(401).json({ error: "Not logged in.", code: "NOT_LOGGED_IN" });
      return;
    }
    // Only change the fields that were sent. A missing field keeps its value.
    const data: {
      bloodGroup?: string | null;
      allergies?: string | null;
      conditions?: string | null;
      medications?: string | null;
      emergencyContactName?: string | null;
      emergencyContactPhone?: string | null;
    } = {};
    const input = parsed.data;
    if (input.bloodGroup !== undefined) data.bloodGroup = input.bloodGroup;
    if (input.allergies !== undefined) data.allergies = input.allergies;
    if (input.conditions !== undefined) data.conditions = input.conditions;
    if (input.medications !== undefined) data.medications = input.medications;
    if (input.emergencyContactName !== undefined) data.emergencyContactName = input.emergencyContactName;
    if (input.emergencyContactPhone !== undefined) data.emergencyContactPhone = input.emergencyContactPhone;
    const profile = await db.healthProfile.upsert({
      where: { userId },
      create: { userId, ...data },
      update: data,
      select: selectProfile,
    });
    res.json({ profile });
  } catch (error) {
    console.error("Could not save profile:", error);
    res.status(500).json({ error: "Could not save your profile. Please try again.", code: "PROFILE_FAILED" });
  }
});
