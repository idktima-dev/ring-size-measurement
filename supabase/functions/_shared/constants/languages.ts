export const LANGUAGE_NAMES = {
  en: "English",
  uk: "Ukrainian",
  de: "German",
} as const;

export type Language = keyof typeof LANGUAGE_NAMES;