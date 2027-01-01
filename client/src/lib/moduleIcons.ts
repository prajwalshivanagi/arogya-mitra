import type { IconName } from "../components/icons";
import type { FeatureModuleId } from "../i18n/appCopy";

// Icon for each dashboard tile. Shared by the dashboard and the "coming soon" page.
export const MODULE_ICONS: Record<FeatureModuleId, IconName> = {
  hospitals: "hospital",
  mother: "mother",
  asha: "users",
  nutrition: "bowl",
  schemes: "scheme",
  awareness: "shield",
  reminders: "bell",
  news: "news",
  emergency: "siren",
  profile: "user",
  history: "clock",
};
