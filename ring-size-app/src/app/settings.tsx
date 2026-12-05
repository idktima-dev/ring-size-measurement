import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import SettingsInfoDialog, {
  type SettingsDialogKind,
} from "@/components/settings/SettingsInfoDialog";

export default function Settings() {
  const { t } = useTranslation();
  const [dialogKind, setDialogKind] = useState<SettingsDialogKind | null>(null);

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

        <Text style={styles.title}>{t("settings.title")}</Text>

        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.sectionTitle}>{t("settings.general")}</Text>

        <View style={styles.card}>
          <Pressable style={styles.item} onPress={() => router.push("/language")}>
            <View style={styles.itemLeft}>
              <Ionicons name="language-outline" size={24} color="#4285F4" />

              <Text style={styles.itemText}>{t("settings.language")}</Text>
            </View>

            <Ionicons name="chevron-forward" size={22} color="#999" />
          </Pressable>

          <View style={styles.divider} />

          <Pressable
            style={styles.item}
            onPress={() => router.push("/photo-guide")}
          >
            <View style={styles.itemLeft}>
              <Ionicons name="camera-outline" size={24} color="#4285F4" />

              <Text style={styles.itemText}>{t("settings.photoGuide")}</Text>
            </View>

            <Ionicons name="chevron-forward" size={22} color="#999" />
          </Pressable>

          <View style={styles.divider} />

          <Pressable
            style={styles.item}
            onPress={() => setDialogKind("webDemo")}
          >
            <View style={styles.itemLeft}>
              <Ionicons name="star-outline" size={24} color="#4285F4" />

              <Text style={styles.itemText}>{t("settings.rate")}</Text>
            </View>

            <Ionicons name="chevron-forward" size={22} color="#999" />
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>{t("settings.information")}</Text>

        <View style={styles.card}>
          <Pressable
            style={styles.item}
            onPress={() => setDialogKind("webDemo")}
          >
            <View style={styles.itemLeft}>
              <Ionicons
                name="shield-checkmark-outline"
                size={24}
                color="#4285F4"
              />

              <Text style={styles.itemText}>{t("settings.privacy")}</Text>
            </View>

            <Ionicons name="chevron-forward" size={22} color="#999" />
          </Pressable>

          <View style={styles.divider} />

          <Pressable
            style={styles.item}
            onPress={() => setDialogKind("about")}
          >
            <View style={styles.itemLeft}>
              <Ionicons
                name="information-circle-outline"
                size={24}
                color="#4285F4"
              />

              <Text style={styles.itemText}>{t("settings.about")}</Text>
            </View>

            <Ionicons name="chevron-forward" size={22} color="#999" />
          </Pressable>
        </View>

        <Text style={styles.version}>Ring Size AI • v1.0.0</Text>
      </ScrollView>

      <SettingsInfoDialog
        visible={dialogKind !== null}
        kind={dialogKind ?? "webDemo"}
        onClose={() => setDialogKind(null)}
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

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#777",
    marginBottom: 12,
    marginTop: 18,
    marginLeft: 4,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 22,
    overflow: "hidden",
    elevation: 2,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 18,
  },

  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },

  itemText: {
    fontSize: 18,
    color: "#111",
  },

  divider: {
    height: 1,
    backgroundColor: "#ECECEC",
    marginLeft: 60,
  },

  version: {
    marginTop: 30,
    marginBottom: 10,
    textAlign: "center",
    color: "#999",
    fontSize: 15,
  },
});
