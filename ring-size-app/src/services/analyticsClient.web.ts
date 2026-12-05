import { getApps, initializeApp } from "firebase/app";
import {
  getAnalytics,
  isSupported,
  logEvent,
  type Analytics,
} from "firebase/analytics";

type EventParams = Record<
  string,
  string | number | boolean | null | undefined
>;

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

let analyticsInitialization: Promise<Analytics | null> | undefined;
let configurationWarningShown = false;

async function initializeAnalytics(): Promise<Analytics | null> {
  const requiredValues = [
    firebaseConfig.apiKey,
    firebaseConfig.projectId,
    firebaseConfig.appId,
    firebaseConfig.measurementId,
  ];

  if (requiredValues.some((value) => !value)) {
    if (!configurationWarningShown) {
      console.warn(
        "[Analytics] Browser analytics are disabled. Configure the Firebase web environment variables to enable them.",
      );
      configurationWarningShown = true;
    }

    return null;
  }

  if (!(await isSupported())) {
    console.warn(
      "[Analytics] Firebase Analytics is not supported in this browser.",
    );
    return null;
  }

  const app =
    getApps().find((candidate) => candidate.name === "ring-size-app-web") ??
    initializeApp(firebaseConfig, "ring-size-app-web");

  return getAnalytics(app);
}

export async function trackEvent(
  eventName: string,
  params?: EventParams,
): Promise<void> {
  try {
    analyticsInitialization ??= initializeAnalytics();
    const analytics = await analyticsInitialization;

    if (!analytics) {
      return;
    }

    const supportedParams: Record<string, string | number | boolean> = {};

    for (const [key, value] of Object.entries(params ?? {})) {
      if (
        typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean"
      ) {
        supportedParams[key] = value;
      }
    }

    logEvent(analytics, eventName, supportedParams);
  } catch (error) {
    console.error(`[Analytics] Failed to log "${eventName}"`, error);
  }
}
