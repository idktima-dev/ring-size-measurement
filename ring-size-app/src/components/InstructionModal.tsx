import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

type InstructionModalProps = {
  visible: boolean;
  onClose: () => void;
  onContinue: () => void;
  mode: "finger" | "ring";
};

export default function InstructionModal({
  visible,
  onClose,
  onContinue,
  mode,
}: InstructionModalProps) {
  const { t } = useTranslation();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {t(`${mode}.instructions.title`)}
          </Text>

          <Text style={styles.modalDescription}>
            {t(`${mode}.instructions.description`)}
          </Text>

          <View style={styles.instructions}>
            <View style={styles.instructionRow}>
              <Ionicons
                name={
                  mode === "finger" ? "hand-left-outline" : "ellipse-outline"
                }
                size={26}
                color="#4285F4"
              />

              <Text style={styles.instructionText}>
                {t(`${mode}.instructions.${mode}`)}
              </Text>
            </View>

            <View style={styles.instructionRow}>
              <Ionicons name="card-outline" size={26} color="#4285F4" />

              <Text style={styles.instructionText}>
                {t(`${mode}.instructions.card`)}
              </Text>
            </View>

            <View style={styles.instructionRow}>
              <Ionicons name="sunny-outline" size={26} color="#4285F4" />

              <Text style={styles.instructionText}>
                {t(`${mode}.instructions.light`)}
              </Text>
            </View>

            <View style={styles.instructionRow}>
              <Ionicons name="camera-outline" size={26} color="#4285F4" />

              <Text style={styles.instructionText}>
                {t(`${mode}.instructions.camera`)}
              </Text>
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={onContinue}
          >
            <Text style={styles.buttonText}>
              {t(`${mode}.instructions.continue`)}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  modalContainer: {
    width: "100%",
    maxWidth: 500,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 25,
  },

  modalTitle: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },

  modalDescription: {
    marginTop: 15,
    textAlign: "center",
    fontSize: 16,
    color: "#666",
    lineHeight: 24,
  },

  instructions: {
    marginTop: 30,
    gap: 22,
  },

  instructionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

  instructionText: {
    flex: 1,
    fontSize: 17,
    lineHeight: 24,
  },

  button: {
    marginTop: 35,
    backgroundColor: "#4285F4",
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
  },

  buttonPressed: {
    backgroundColor: "#2F6FDB",
    transform: [{ scale: 0.98 }],
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});
