import AsyncStorage from "@react-native-async-storage/async-storage";

import i18n from "@/locales/i18n";
import { AppLanguage, LANGUAGES } from "@/constants/languages";

const LANGUAGE_KEY = "language";

export async function changeLanguage(
  language: AppLanguage,
): Promise<void> {
  await i18n.changeLanguage(language);

  await AsyncStorage.setItem(LANGUAGE_KEY, language);
}

export function getCurrentLanguage(): AppLanguage {
  return i18n.language as AppLanguage;
}

export async function loadSavedLanguage(): Promise<void> {
  try {
    const savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);

    if (
      savedLanguage &&
      LANGUAGES.some((language) => language.code === savedLanguage)
    ) {
      await i18n.changeLanguage(savedLanguage);
    }
  } catch (error) {
    console.error("Failed to load language:", error);
  }
}

export function getSupportedLanguages() {
  return LANGUAGES;
}