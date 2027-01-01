import type { FeatureModuleId } from "../i18n/appCopy";

// Where each dashboard tile opens.
export const MODULE_ROUTES: Record<FeatureModuleId, string> = {
  hospitals: "/hospitals",
  mother: "/module/mother",
  asha: "/asha",
  nutrition: "/module/nutrition",
  schemes: "/module/schemes",
  awareness: "/module/awareness",
  reminders: "/reminders",
  news: "/news",
  emergency: "/emergency",
  profile: "/profile",
  history: "/history",
};
