import analytics from "@/services/analyticsService";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Index() {
  const { t } = useTranslation();

  const handleContinue = async () => {
    await analytics.logContinueClicked();
    router.replace("/camera");
  };

  const features = [
    {
      icon: "finger-print-outline",
      text: t("welcome.features.finger"),
    },
    {
      icon: "radio-button-off-outline",
      text: t("welcome.features.ring"),
    },
    {
      icon: "card-outline",
      text: t("welcome.features.card"),
    },
    {
      icon: "flash-outline",
      text: t("welcome.features.ai"),
    },
  ] as const;

  return (
    <View style={styles.container}>
      <View style={styles.block}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Ionicons
            name="diamond-outline"
            size={72}
            color="#4285F4"
            style={{
              alignSelf: "center",
              marginBottom: 20,
            }}
          />

          <Text style={styles.title}>
            {t("welcome.title")}
          </Text>

          <Text style={styles.description}>
            {t("welcome.description")}
          </Text>

          <View style={styles.features}>
            {features.map((feature) => (
              <View
                key={feature.text}
                style={styles.featureRow}
              >
                <Ionicons
                  name={feature.icon}
                  size={24}
                  color="#4285F4"
                />

                <Text style={styles.featureText}>
                  {feature.text}
                </Text>
              </View>
            ))}
          </View>
        </ScrollView>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={handleContinue}
        >
          <Text style={styles.buttonText}>
            {t("welcome.continue")}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F7FA",
    padding: 20,
  },

  block: {
    width: "100%",
    maxWidth: 500,
    maxHeight: "80%",
    backgroundColor: "white",
    borderRadius: 24,
    padding: 28,
    elevation: 5,
  },

  scroll: {
    flexGrow: 0,
  },

  scrollContent: {
    paddingBottom: 10,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
  },

  description: {
    marginTop: 18,
    fontSize: 18,
    color: "#555",
    textAlign: "center",
    lineHeight: 28,
  },

  features: {
    marginTop: 35,
    gap: 22,
  },

  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

  featureText: {
    flex: 1,
    fontSize: 17,
    lineHeight: 24,
  },

  button: {
    marginTop: 24,
    backgroundColor: "#4285F4",
    borderRadius: 12,
    paddingVertical: 16,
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