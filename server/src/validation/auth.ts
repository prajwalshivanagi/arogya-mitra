import { z } from "zod";

// Kannada letters use combining marks, so \p{L} and \p{M} are both allowed.
const NAME_REGEX = /^[\p{L}\p{M}]+(?: +[\p{L}\p{M}]+)*$/u;
const PLACE_REGEX = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;
const PIN_REGEX = /^[1-9][0-9]{5}$/;
const MOBILE_REGEX = /^[6-9][0-9]{9}$/;

function cleanText(value: unknown): unknown {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : value;
}

function cleanEmail(value: unknown): unknown {
  return typeof value === "string" ? value.trim().toLowerCase() : value;
}

// Accept "9876543210", "98765 43210", "+91 98765 43210" and "09876543210".
function cleanMobile(value: unknown): unknown {
  if (typeof value !== "string") return value;
  let digits = value.replace(/[\s\-()]/g, "");
  if (digits.startsWith("+91") && digits.length === 13) {
    digits = digits.slice(3);
  } else if (digits.startsWith("91") && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0") && digits.length === 11) {
    digits = digits.slice(1);
  }
  return digits;
}

const nameField = z.preprocess(
  cleanText,
  z
    .string()
    .min(2, "Full name must be at least 2 characters.")
    .max(80, "Full name is too long.")
    .regex(NAME_REGEX, "Full name must use letters and spaces only."),
);

const emailField = z.preprocess(cleanEmail, z.email("Enter a valid email address."));

const mobileField = z.preprocess(
  cleanMobile,
  z.string().regex(MOBILE_REGEX, "Enter a valid 10-digit mobile number."),
);

function placeField(label: string) {
  return z.preprocess(
    cleanText,
    z
      .string()
      .min(2, `Enter your ${label}.`)
      .max(80, `${label} is too long.`)
      .regex(PLACE_REGEX, `${label} must use letters only.`),
  );
}

const pinField = z.preprocess(
  cleanText,
  z.string().regex(PIN_REGEX, "Enter a valid 6-digit PIN code."),
);

export const passwordField = z
  .string()
  .min(8, "Password must be at least 8 characters.")
  .max(72, "Password is too long.")
  .regex(/[A-Z]/, "Password needs one uppercase letter.")
  .regex(/[a-z]/, "Password needs one lowercase letter.")
  .regex(/[0-9]/, "Password needs one number.")
  .regex(/[^A-Za-z0-9\s]/, "Password needs one special character.");

const coordinatesFields = {
  latitude: z.number().min(-90, "Latitude is not valid.").max(90, "Latitude is not valid.").nullish(),
  longitude: z
    .number()
    .min(-180, "Longitude is not valid.")
    .max(180, "Longitude is not valid.")
    .nullish(),
};

function passwordsMatch(data: { password: string; confirmPassword: string }) {
  return data.password === data.confirmPassword;
}

function coordinatesComplete(data: { latitude?: number | null; longitude?: number | null }) {
  return (data.latitude == null) === (data.longitude == null);
}

const passwordMatchMessage = {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
};

export const registerSchema = z
  .object({
    fullName: nameField,
    email: emailField,
    mobile: mobileField,
    state: placeField("state"),
    district: placeField("district"),
    taluk: placeField("taluk"),
    village: placeField("village or town"),
    pincode: pinField,
    password: passwordField,
    confirmPassword: z.string(),
    ...coordinatesFields,
  })
  .refine(passwordsMatch, passwordMatchMessage)
  .refine(coordinatesComplete, {
    message: "Location is incomplete. Share both latitude and longitude.",
    path: ["latitude"],
  });

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Enter your password."),
});

export const forgotPasswordSchema = z
  .object({
    email: emailField,
    mobile: mobileField,
    password: passwordField,
    confirmPassword: z.string(),
  })
  .refine(passwordsMatch, passwordMatchMessage);

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

// Turn Zod issues into { fieldName: "message" } for the form.
export function toFieldErrors(error: z.ZodError): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!fields[key]) fields[key] = issue.message;
  }
  return fields;
}
