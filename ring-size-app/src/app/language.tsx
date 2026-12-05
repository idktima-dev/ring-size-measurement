import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import analytics from "@/services/analyticsService";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { LANGUAGES, AppLanguage } from "@/constants/languages";
import { changeLanguage } from "@/services/languageService";


export default function Language() {
  const { t, i18n } = useTranslation();

const currentLanguage = i18n.resolvedLanguage?.split("-")[0] as AppLanguage;

  async function handleSelectLanguage(language: AppLanguage) {
    if (language === currentLanguage) {
      router.back();
      return;
    }

    await changeLanguage(language);
    await analytics.logLanguageChanged(language);

    router.back();
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed,
          ]}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={26} color="#000" />
        </Pressable>

        <Text style={styles.title}>{t("language.title")}</Text>

        <View style={styles.headerPlaceholder} />
      </View>

      <FlatList
        data={LANGUAGES}
        keyExtractor={(item) => item.code}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.divider} />}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.item,
              pressed && styles.itemPressed,
            ]}
            onPress={() => handleSelectLanguage(item.code)}
          >
            <Text style={styles.languageName}>
              {item.nativeName}
            </Text>

            {item.code === currentLanguage && (
              <Ionicons
                name="checkmark-circle"
                size={24}
                color="#4285F4"
              />
            )}
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },

  backButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
  },

  backButtonPressed: {
    backgroundColor: "#ECECEC",
    transform: [{ scale: 0.96 }],
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111",
  },

  headerPlaceholder: {
    width: 46,
  },

  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  item: {
    backgroundColor: "white",
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 2,
  },

  itemPressed: {
    backgroundColor: "#ECECEC",
    transform: [{ scale: 0.99 }],
  },

  languageName: {
    fontSize: 18,
    fontWeight: "500",
    color: "#111",
  },

  divider: {
    height: 12,
  },
});