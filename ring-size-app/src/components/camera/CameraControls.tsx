import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";

type CameraControlsProps = {
  bottomInset: number;
  onTakePhoto: () => void;
  onGalleryPress: () => void;
  onModePress: () => void;
};

export default function CameraControls({
  bottomInset,
  onTakePhoto,
  onGalleryPress,
  onModePress,
}: CameraControlsProps) {
  return (
    <View
      style={[
        styles.container,
        {
          bottom: bottomInset + 24,
        },
      ]}
    >
      <View style={styles.controls}>
        <Pressable
          style={({ pressed }) => [
            styles.sideButton,
            pressed && styles.sideButtonPressed,
          ]}
          onPress={onGalleryPress}
        >
          <Ionicons name="images-outline" size={28} color="white" />
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.captureButton,
            pressed && styles.capturePressed,
          ]}
          onPress={onTakePhoto}
        >
          <View style={styles.captureInner} />
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.sideButton,
            pressed && styles.sideButtonPressed,
          ]}
          onPress={onModePress}
        >
          <Ionicons name="apps-outline" size={28} color="white" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    right: 0,

    alignItems: "center",
  },

  controls: {
    width: "100%",
    paddingHorizontal: 35,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sideButton: {
    width: 58,
    height: 58,

    borderRadius: 29,

    borderWidth: 2,
    borderColor: "white",

    backgroundColor: "rgba(0,0,0,0.25)",

    justifyContent: "center",
    alignItems: "center",
  },

  sideButtonPressed: {
    backgroundColor: "rgba(255,255,255,0.2)",
    transform: [{ scale: 0.95 }],
  },

  captureButton: {
    width: 94,
    height: 94,

    borderRadius: 47,

    borderWidth: 5,
    borderColor: "white",

    justifyContent: "center",
    alignItems: "center",
  },

  capturePressed: {
    transform: [{ scale: 0.94 }],
  },

  captureInner: {
    width: 76,
    height: 76,

    borderRadius: 38,

    backgroundColor: "white",
  },
});