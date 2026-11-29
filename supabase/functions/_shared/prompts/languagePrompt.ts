import {
  Language,
  LANGUAGE_NAMES,
} from "../constants/languages.ts";

export function languagePrompt(language: Language): string {
  return `
Respond ONLY in ${LANGUAGE_NAMES[language]}.

All explanation fields, recommendations, error messages and every string value in the JSON response must be written in ${LANGUAGE_NAMES[language]}.
`;
}