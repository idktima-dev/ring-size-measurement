import analytics from "@react-native-firebase/analytics";

type EventParams = Record<
  string,
  string | number | boolean | null | undefined
>;

export async function trackEvent(
  eventName: string,
  params?: EventParams,
): Promise<void> {
  try {
    await analytics().logEvent(eventName, params);
  } catch (error) {
    console.error(`[Analytics] Failed to log "${eventName}"`, error);
  }
}
