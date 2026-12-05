import CameraFrame from "@/components/camera/CameraFrame";
import { CameraMode } from "@/types/camera";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

type CameraOverlayProps = {
  mode: CameraMode;
  onSettingsPress: () => void;
};

export default function CameraOverlay({
  mode,
  onSettingsPress,
}: CameraOverlayProps) {
  return (
    <View style={styles.container} pointerEvents="box-none">
      <View style={styles.topBar}>
        <Pressable
          style={({ pressed }) => [
            styles.settingsButton,
            pressed && styles.settingsButtonPressed,
          ]}
          onPress={onSettingsPress}
        >
          <Ionicons name="settings-outline" size={28} color="white" />
        </Pressable>
      </View>

      <View style={styles.center} pointerEvents="none">
        <CameraFrame mode={mode} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,

    justifyContent: "space-between",
  },

  topBar: {
    marginTop: 60,

    paddingHorizontal: 20,

    alignItems: "flex-end",
  },

  settingsButton: {
    width: 48,
    height: 48,

    borderRadius: 24,

    backgroundColor: "rgba(0,0,0,0.35)",

    justifyContent: "center",
    alignItems: "center",
  },

  settingsButtonPressed: {
    backgroundColor: "rgba(0,0,0,0.55)",

    transform: [{ scale: 0.95 }],
  },

  center: {
    flex: 1,

    justifyContent: "center",
    alignItems: "center",

    transform: [{ translateY: -80 }],
  },
});
