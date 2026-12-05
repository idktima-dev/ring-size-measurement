import { useTranslation } from "react-i18next";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export type SettingsDialogKind = "about" | "webDemo";

type SettingsInfoDialogProps = {
  visible: boolean;
  kind: SettingsDialogKind;
  onClose: () => void;
};

export default function SettingsInfoDialog({
  visible,
  kind,
  onClose,
}: SettingsInfoDialogProps) {
  const { t } = useTranslation();
  const isAbout = kind === "about";

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          <ScrollView
            style={styles.message}
            contentContainerStyle={styles.messageContent}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.title}>
              {t(
                isAbout
                  ? "settings.aboutDialog.title"
                  : "settings.webDemoDialog.title",
              )}
            </Text>

            {isAbout ? (
              <>
                <Text style={styles.description}>
                  {t("settings.aboutDialog.description")}
                </Text>
                <Text style={styles.sectionTitle}>
                  {t("settings.aboutDialog.webDemoHeading")}
                </Text>
                <Text style={styles.description}>
                  {t("settings.aboutDialog.webDemoDescription")}
                </Text>
                <Text style={styles.disclaimer}>
                  {t("settings.aboutDialog.disclaimer")}
                </Text>
              </>
            ) : (
              <Text style={styles.description}>
                {t("settings.webDemoDialog.description")}
              </Text>
            )}
          </ScrollView>

          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.closeButton,
              pressed && styles.closeButtonPressed,
            ]}
            onPress={onClose}
          >
            <Text style={styles.closeButtonText}>{t("common.close")}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  dialog: {
    width: "100%",
    maxWidth: 480,
    maxHeight: "85%",
    padding: 24,
    borderRadius: 20,
    backgroundColor: "white",
  },
  message: {
    flexShrink: 1,
  },
  messageContent: {
    gap: 14,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    lineHeight: 28,
    color: "#111",
    textAlign: "center",
  },
  sectionTitle: {
    marginTop: 4,
    fontSize: 17,
    fontWeight: "600",
    color: "#111",
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#555",
  },
  disclaimer: {
    fontSize: 15,
    lineHeight: 22,
    color: "#666",
  },
  closeButton: {
    marginTop: 20,
    paddingVertical: 13,
    borderRadius: 10,
    backgroundColor: "#4285F4",
    alignItems: "center",
  },
  closeButtonPressed: {
    opacity: 0.85,
  },
  closeButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});