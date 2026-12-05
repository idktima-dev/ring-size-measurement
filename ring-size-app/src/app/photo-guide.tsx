import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function PhotoGuide() {
  const { t } = useTranslation();

  const steps = [
    {
      title: t("settings.photoGuideScreen.steps.place.title"),
      description: t("settings.photoGuideScreen.steps.place.description"),
    },
    {
      title: t("settings.photoGuideScreen.steps.camera.title"),
      description: t("settings.photoGuideScreen.steps.camera.description"),
    },
    {
      title: t("settings.photoGuideScreen.steps.lighting.title"),
      description: t("settings.photoGuideScreen.steps.lighting.description"),
    },
    {
      title: t("settings.photoGuideScreen.steps.focus.title"),
      description: t("settings.photoGuideScreen.steps.focus.description"),
    },
    {
      title: t("settings.photoGuideScreen.steps.frame.title"),
      description: t("settings.photoGuideScreen.steps.frame.description"),
    },
  ];

  const checklist = [
    t("settings.photoGuideScreen.checklist.ringAndCard"),
    t("settings.photoGuideScreen.checklist.brightAndSharp"),
    t("settings.photoGuideScreen.checklist.fullyVisible"),
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t("common.back")}
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed,
          ]}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={26} color="#000" />
        </Pressable>

        <Text style={styles.title}>
          {t("settings.photoGuideScreen.title")}
        </Text>

        <View style={styles.headerPlaceholder} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.intro}>
          {t("settings.photoGuideScreen.intro")}
        </Text>

        <Text style={styles.sectionTitle}>
          {t("settings.photoGuideScreen.stepsTitle")}
        </Text>
        <View style={styles.card}>
          {steps.map((step, index) => (
            <View key={step.title}>
              <View style={styles.step}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <View style={styles.stepCopy}>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepDescription}>
                    {step.description}
                  </Text>
                </View>
              </View>
              {index < steps.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>
          {t("settings.photoGuideScreen.checklistTitle")}
        </Text>
        <View style={styles.card}>
          {checklist.map((item) => (
            <View key={item} style={styles.checklistItem}>
              <Ionicons
                name="checkmark-circle-outline"
                size={22}
                color="#4285F4"
              />
              <Text style={styles.checklistText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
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
    fontSize: 24,
    fontWeight: "700",
    color: "#111",
  },
  headerPlaceholder: {
    width: 46,
  },
  content: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  intro: {
    marginBottom: 8,
    fontSize: 16,
    lineHeight: 24,
    color: "#555",
  },
  sectionTitle: {
    marginTop: 18,
    marginBottom: 12,
    marginLeft: 4,
    fontSize: 18,
    fontWeight: "600",
    color: "#777",
  },
  card: {
    paddingHorizontal: 18,
    backgroundColor: "white",
    borderRadius: 18,
    elevation: 2,
  },
  step: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    marginRight: 14,
    borderRadius: 16,
    backgroundColor: "#EAF2FF",
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumberText: {
    color: "#2868C7",
    fontSize: 16,
    fontWeight: "700",
  },
  stepCopy: {
    flex: 1,
  },
  stepTitle: {
    marginBottom: 4,
    color: "#111",
    fontSize: 16,
    fontWeight: "600",
  },
  stepDescription: {
    color: "#555",
    fontSize: 15,
    lineHeight: 22,
  },
  divider: {
    height: 1,
    backgroundColor: "#ECECEC",
    marginLeft: 46,
  },
  checklistItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    gap: 12,
  },
  checklistText: {
    flex: 1,
    color: "#333",
    fontSize: 15,
    lineHeight: 22,
  },
});