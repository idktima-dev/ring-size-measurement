export const LANGUAGES = [
  {
    code: "en",
    nativeName: "English",
  },
  {
    code: "uk",
    nativeName: "Українська",
  },
  {
    code: "de",
    nativeName: "Deutsch",
  },
] as const;

export type AppLanguage = (typeof LANGUAGES)[number]["code"];