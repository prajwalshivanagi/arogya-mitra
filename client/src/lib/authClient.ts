import { ApiError } from "./api";
import type { AuthCopy } from "../i18n/authCopy";

export type FieldKey =
  | "fullName"
  | "email"
  | "mobile"
  | "state"
  | "district"
  | "taluk"
  | "village"
  | "pincode"
  | "password"
  | "confirmPassword";

export type FieldErrors = Partial<Record<FieldKey, string>>;

// These rules match the server rules in server/src/validation/auth.ts.
// Kannada letters use combining marks, so \p{L} and \p{M} are both allowed.
const NAME_REGEX = /^[\p{L}\p{M}]+(?: +[\p{L}\p{M}]+)*$/u;
const PLACE_REGEX = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;
const PIN_REGEX = /^[1-9][0-9]{5}$/;
const MOBILE_REGEX = /^[6-9][0-9]{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Accept "9876543210", "98765 43210", "+91 98765 43210" and "09876543210".
export function normalizeMobile(value: string): string {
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

export type PasswordRuleKey = "length" | "upper" | "lower" | "number" | "special";

export const PASSWORD_RULES: PasswordRuleKey[] = ["length", "upper", "lower", "number", "special"];

export function checkPassword(password: string): Record<PasswordRuleKey, boolean> {
  return {
    length: password.length >= 8 && password.length <= 72,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9\s]/.test(password),
  };
}

export function passwordIsStrong(password: string): boolean {
  return PASSWORD_RULES.every((rule) => checkPassword(password)[rule]);
}

export type SignupForm = {
  fullName: string;
  email: string;
  mobile: string;
  state: string;
  district: string;
  taluk: string;
  village: string;
  pincode: string;
  password: string;
  confirmPassword: string;
};

export type LoginForm = { email: string; password: string };

export type ForgotPasswordForm = {
  email: string;
  mobile: string;
  password: string;
  confirmPassword: string;
};

function validateEmail(value: string, copy: AuthCopy): string | undefined {
  const email = value.trim().toLowerCase();
  if (!email) return copy.errors.required;
  if (!EMAIL_REGEX.test(email)) return copy.errors.email;
  return undefined;
}

function validateMobile(value: string, copy: AuthCopy): string | undefined {
  const mobile = normalizeMobile(value);
  if (!mobile) return copy.errors.required;
  if (!MOBILE_REGEX.test(mobile)) return copy.errors.mobile;
  return undefined;
}

function validatePlace(value: string, copy: AuthCopy): string | undefined {
  const text = value.trim().replace(/\s+/g, " ");
  if (!text) return copy.errors.required;
  if (text.length < 2 || text.length > 80 || !PLACE_REGEX.test(text)) return copy.errors.place;
  return undefined;
}

function validateNewPassword(
  password: string,
  confirmPassword: string,
  copy: AuthCopy,
): Pick<FieldErrors, "password" | "confirmPassword"> {
  const errors: Pick<FieldErrors, "password" | "confirmPassword"> = {};
  if (!password) errors.password = copy.errors.required;
  else if (!passwordIsStrong(password)) errors.password = copy.errors.password;
  if (!confirmPassword) errors.confirmPassword = copy.errors.required;
  else if (confirmPassword !== password) errors.confirmPassword = copy.errors.confirm;
  return errors;
}

export function validateSignup(form: SignupForm, copy: AuthCopy): FieldErrors {
  const errors: FieldErrors = {};

  const name = form.fullName.trim().replace(/\s+/g, " ");
  if (!name) errors.fullName = copy.errors.required;
  else if (name.length < 2 || name.length > 80 || !NAME_REGEX.test(name)) {
    errors.fullName = copy.errors.name;
  }

  const emailError = validateEmail(form.email, copy);
  if (emailError) errors.email = emailError;

  const mobileError = validateMobile(form.mobile, copy);
  if (mobileError) errors.mobile = mobileError;

  const stateError = validatePlace(form.state, copy);
  if (stateError) errors.state = stateError;

  const districtError = validatePlace(form.district, copy);
  if (districtError) errors.district = districtError;

  const talukError = validatePlace(form.taluk, copy);
  if (talukError) errors.taluk = talukError;

  const villageError = validatePlace(form.village, copy);
  if (villageError) errors.village = villageError;

  const pincode = form.pincode.trim();
  if (!pincode) errors.pincode = copy.errors.required;
  else if (!PIN_REGEX.test(pincode)) errors.pincode = copy.errors.pincode;

  Object.assign(errors, validateNewPassword(form.password, form.confirmPassword, copy));

  return errors;
}

export function validateLogin(form: LoginForm, copy: AuthCopy): FieldErrors {
  const errors: FieldErrors = {};
  const emailError = validateEmail(form.email, copy);
  if (emailError) errors.email = emailError;
  if (!form.password) errors.password = copy.errors.required;
  return errors;
}

export function validateForgotPassword(form: ForgotPasswordForm, copy: AuthCopy): FieldErrors {
  const errors: FieldErrors = {};
  const emailError = validateEmail(form.email, copy);
  if (emailError) errors.email = emailError;
  const mobileError = validateMobile(form.mobile, copy);
  if (mobileError) errors.mobile = mobileError;
  Object.assign(errors, validateNewPassword(form.password, form.confirmPassword, copy));
  return errors;
}

export type AuthErrorInfo = {
  formError?: string;
  field?: FieldKey;
  message?: string;
  fields?: Record<string, string>;
};

// Turn an error from the server into text the form can show.
export function describeAuthError(error: unknown, copy: AuthCopy): AuthErrorInfo {
  if (!(error instanceof ApiError)) {
    return { formError: copy.errors.generic };
  }

  switch (error.code) {
    case "EMAIL_TAKEN":
      return { field: "email", message: copy.errors.emailTaken };
    case "MOBILE_TAKEN":
      return { field: "mobile", message: copy.errors.mobileTaken };
    case "INVALID_CREDENTIALS":
      return { formError: copy.errors.invalidCredentials };
    case "DETAILS_MISMATCH":
      return { formError: copy.errors.detailsMismatch };
    case "TOO_MANY_ATTEMPTS":
      return { formError: copy.errors.tooMany };
    case "DB_NOT_CONFIGURED":
      return { formError: copy.errors.dbNotConfigured };
    case "NETWORK":
      return { formError: copy.errors.network };
  }

  if (error.fields) {
    return { fields: error.fields };
  }

  return { formError: error.message || copy.errors.generic };
}
