import { useAnalysisStore } from "@/store/analysisStore";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";

type ResultSheetProps = {
  onClose: () => void;
};

export default function ResultSheet({ onClose }: ResultSheetProps) {
  const { t } = useTranslation();

  const result = useAnalysisStore((state) => state.result);
  const clearResult = useAnalysisStore((state) => state.clearResult);

  if (!result) {
    return null;
  }

  const isError = result.error !== null;

  const close = () => {
    clearResult();
    onClose();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons
          name={isError ? "warning-outline" : "checkmark-circle"}
          size={70}
          color={isError ? "#F59E0B" : "#22C55E"}
        />

        <Text style={styles.title}>
          {isError ? t("result.errorTitle") : t("result.title")}
        </Text>

        <Text style={styles.subtitle}>
          {isError ? result.error : t("result.subtitle")}
        </Text>
      </View>

      {!isError && "euSize" in result && (
        <>
          <ResultCard
            title={t("result.euSize")}
            value={String(result.euSize)}
          />

          <ResultCard
            title={t("result.usSize")}
            value={String(result.usSize)}
          />

          <ResultCard
            title={t("result.diameter")}
            value={`${result.diameter!.toFixed(1)} mm`}
          />
        </>
      )}

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={close}
      >
        <Text style={styles.buttonText}>
          {isError ? t("result.tryAgain") : t("common.close")}
        </Text>
      </Pressable>
    </View>
  );
}

type ResultCardProps = {
  title: string;
  value: string;
};

function ResultCard({ title, value }: ResultCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>

      <Text style={styles.cardValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 10,
  },

  header: {
    alignItems: "center",
    marginBottom: 30,
  },

  title: {
    marginTop: 16,

    fontSize: 28,
    fontWeight: "700",

    textAlign: "center",
  },

  subtitle: {
    marginTop: 10,

    fontSize: 16,
    color: "#666",

    textAlign: "center",

    lineHeight: 24,
  },

  card: {
    backgroundColor: "#F7F8FA",

    borderRadius: 18,

    paddingVertical: 18,
    paddingHorizontal: 20,

    marginBottom: 14,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardTitle: {
    fontSize: 17,
    color: "#666",
  },

  cardValue: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
  },

  button: {
    marginTop: 16,

    backgroundColor: "#4285F4",

    borderRadius: 16,

    paddingVertical: 16,

    alignItems: "center",
  },

  buttonPressed: {
    opacity: 0.85,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});