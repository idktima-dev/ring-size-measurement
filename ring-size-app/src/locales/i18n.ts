import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Localization from "expo-localization";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import de from "./de/translation.json";
import en from "./en/translation.json";
import uk from "./uk/translation.json";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: en,
    },
    de: {
      translation: de,
    },
    uk: {
      translation: uk,
    },
  },

  lng: Localization.getLocales()[0].languageCode ?? "en",

  fallbackLng: "en",

  interpolation: {
    escapeValue: false,
  },
});

export async function loadLanguage() {
  const language = await AsyncStorage.getItem("language");

  if (language) {
    await i18n.changeLanguage(language);
  }
}

export default i18n;
