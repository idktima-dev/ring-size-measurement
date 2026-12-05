import { useTranslation } from "react-i18next";
import type { PermissionResponse } from "expo";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useState } from "react";

type CameraPermissionNoticeProps = {
  onRequestPermission: () => Promise<PermissionResponse>;
};

export default function CameraPermissionNotice({
  onRequestPermission,
}: CameraPermissionNoticeProps) {
  const { t } = useTranslation();
  const [requestFailed, setRequestFailed] = useState(false);

  const requestPermission = async () => {
    try {
      const permission = await onRequestPermission();
      setRequestFailed(!permission.granted);
    } catch (error) {
      console.error("Camera permission request failed:", error);
      setRequestFailed(true);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.notice}>
        <Text style={styles.title}>{t("camera.permissionTitle")}</Text>
        <Text style={styles.description}>
          {t(
            requestFailed
              ? "camera.permissionDenied"
              : "camera.permissionDescription",
          )}
        </Text>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={requestPermission}
        >
          <Text style={styles.buttonText}>{t("camera.allowCamera")}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#151515",
  },
  notice: {
    width: "100%",
    maxWidth: 460,
    alignItems: "center",
    padding: 24,
    borderRadius: 20,
    backgroundColor: "#292929",
  },
  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  description: {
    marginTop: 12,
    color: "#E5E5E5",
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
  },
  button: {
    marginTop: 22,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#4285F4",
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
