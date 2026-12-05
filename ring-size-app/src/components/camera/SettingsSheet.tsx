import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";

type SettingsSheetProps = {
  onLanguagePress?: () => void;
  onGuidePress?: () => void;
  onPrivacyPress?: () => void;
  onAboutPress?: () => void;
};

export default function SettingsSheet({
  onLanguagePress,
  onGuidePress,
  onPrivacyPress,
  onAboutPress,
}: SettingsSheetProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("settings.title")}</Text>

      <SettingItem
        icon="language-outline"
        text={t("settings.language")}
        onPress={onLanguagePress}
      />

      <SettingItem
        icon="camera-outline"
        text={t("settings.photoGuide")}
        onPress={onGuidePress}
      />

      <SettingItem
        icon="shield-checkmark-outline"
        text={t("settings.privacy")}
        onPress={onPrivacyPress}
      />

      <SettingItem
        icon="information-circle-outline"
        text={t("settings.about")}
        onPress={onAboutPress}
      />
    </View>
  );
}

type SettingItemProps = {
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
  onPress?: () => void;
};

function SettingItem({ icon, text, onPress }: SettingItemProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}
      onPress={onPress}
    >
      <View style={styles.left}>
        <Ionicons name={icon} size={24} color="#4285F4" />

        <Text style={styles.itemText}>{text}</Text>
      </View>

      <Ionicons name="chevron-forward" size={22} color="#999" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 28,
  },

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    paddingVertical: 18,

    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  itemPressed: {
    opacity: 0.6,
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  itemText: {
    marginLeft: 16,
    fontSize: 18,
    color: "#111",
  },
});
