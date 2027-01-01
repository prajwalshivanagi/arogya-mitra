import type { ModuleCopy } from "../i18n/moduleCopy";
import { ApiError } from "./api";

// Pick the right error text for a service page call. Falls back to the
// page's own error text when the server sent a specific code.
export function serviceErrorText(
  error: unknown,
  fallback: string,
  common: ModuleCopy["common"],
): string {
  if (error instanceof ApiError) {
    if (error.code === "NOT_LOGGED_IN") return common.session;
    if (error.code === "NETWORK") return common.network;
    if (error.code === "DB_NOT_CONFIGURED") return common.dbNotConfigured;
    if (error.field && error.message) return error.message;
  }
  return fallback;
}
