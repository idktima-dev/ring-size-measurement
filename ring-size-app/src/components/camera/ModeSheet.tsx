import { CameraMode } from "@/types/camera";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";

type ModeSheetProps = {
  mode: CameraMode;
  onSelectMode: (mode: CameraMode) => void;
};

export default function ModeSheet({ mode, onSelectMode }: ModeSheetProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t("camera.chooseMode")}</Text>

      <ModeCard
        icon="finger-print-outline"
        title={t("camera.finger")}
        description={t("camera.fingerDescription")}
        selected={mode === "finger"}
        onPress={() => onSelectMode("finger")}
      />

      <ModeCard
        icon="radio-button-off-outline"
        title={t("camera.ring")}
        description={t("camera.ringDescription")}
        selected={mode === "ring"}
        onPress={() => onSelectMode("ring")}
      />
    </View>
  );
}

type ModeCardProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  selected: boolean;
  onPress: () => void;
};

function ModeCard({
  icon,
  title,
  description,
  selected,
  onPress,
}: ModeCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.left}>
        <View style={styles.icon}>
          <Ionicons name={icon} size={28} color="#4285F4" />
        </View>

        <View style={styles.texts}>
          <Text style={styles.cardTitle}>{title}</Text>

          <Text style={styles.cardDescription}>{description}</Text>
        </View>
      </View>

      <Ionicons
        name={selected ? "checkmark-circle" : "ellipse-outline"}
        size={26}
        color={selected ? "#4285F4" : "#BDBDBD"}
      />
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

  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    padding: 18,

    borderRadius: 18,

    backgroundColor: "#F7F8FA",

    marginBottom: 16,
  },

  selected: {
    borderWidth: 2,
    borderColor: "#4285F4",
    backgroundColor: "#EEF5FF",
  },

  pressed: {
    opacity: 0.8,
  },

  left: {
    flexDirection: "row",
    alignItems: "center",

    flex: 1,
  },

  icon: {
    width: 54,
    height: 54,

    borderRadius: 27,

    backgroundColor: "white",

    justifyContent: "center",
    alignItems: "center",
  },

  texts: {
    flex: 1,
    marginLeft: 16,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111",
  },

  cardDescription: {
    marginTop: 4,

    fontSize: 14,

    color: "#666",

    lineHeight: 20,
  },
});
