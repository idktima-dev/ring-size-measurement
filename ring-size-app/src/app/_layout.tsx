import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import analytics from "@/services/analyticsService";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";

import { loadLanguage } from "../locales/i18n";

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function init() {
      await loadLanguage();

      await analytics.logAppStarted();

      setReady(true);

    }

    init();

  }, []);

  if (!ready) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}
