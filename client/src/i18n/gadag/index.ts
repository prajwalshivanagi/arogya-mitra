import type { Language } from "../LanguageContext";
import { gadagEn } from "./en";
import { knPart1 } from "./knPart1";
import { knPart2 } from "./knPart2";

// Data from the Gadag District Health Resource Pack for the 4 information
// modules. English and Kannada.
export type GadagContent = typeof gadagEn;

export const gadagContent: Record<Language, GadagContent> = {
  en: gadagEn,
  kn: { ...knPart1, ...knPart2 },
};
