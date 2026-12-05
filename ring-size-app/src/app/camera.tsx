import BottomSheet from "@/components/camera/BottomSheet";
import CameraControls from "@/components/camera/CameraControls";
import CameraOverlay from "@/components/camera/CameraOverlay";
import CameraPermissionNotice from "@/components/camera/CameraPermissionNotice";
import LoadingModal from "@/components/camera/LoadingModal";
import ModeSheet from "@/components/camera/ModeSheet";
import ResultSheet from "@/components/camera/ResultSheet";
import SettingsSheet from "@/components/camera/SettingsSheet";
import SettingsInfoDialog, {
  type SettingsDialogKind,
} from "@/components/settings/SettingsInfoDialog";

import { pickImage } from "@/services/galleryService";
import { analyzeFinger, analyzeRing } from "@/services/openAIService";
import analytics from "@/services/analyticsService";

import { useAnalysisStore } from "@/store/analysisStore";
import { CameraMode } from "@/types/camera";

import { CameraView, useCameraPermissions } from "expo-camera";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Alert, Platform, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ActiveSheet = "none" | "mode" | "settings" | "result";

function showCameraError(title: string, message: string) {
  if (Platform.OS === "web") {
    window.alert(`${title}\n${message}`);
    return;
  }

  Alert.alert(title, message);
}

export default function CameraScreen() {
  const cameraRef = useRef<CameraView>(null);

  const [permission, requestPermission] = useCameraPermissions();

  const insets = useSafeAreaInsets();

  const [mode, setMode] = useState<CameraMode>("finger");

  const [loading, setLoading] = useState(false);

  const [activeSheet, setActiveSheet] = useState<ActiveSheet>("none");
  const [settingsDialog, setSettingsDialog] =
    useState<SettingsDialogKind | null>(null);

  const setResult = useAnalysisStore((state) => state.setResult);

  useEffect(() => {
    if (!permission) {
      return;
    }

    if (!permission.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  useEffect(() => {
    if (permission?.granted) {
      analytics.logCameraOpened();
    }
  }, [permission]);

  useEffect(() => {
    if (activeSheet === "result") {
      analytics.logResultViewed();
    }
  }, [activeSheet]);

  const analyzeImage = async (uri: string) => {
    await analytics.logAnalysisStarted();

    try {
      setLoading(true);

      const result =
        mode === "finger"
          ? await analyzeFinger(uri)
          : await analyzeRing(uri);

      if (!("error" in result)) {
        await analytics.logAnalysisCompleted({
          euSize: result.euSize,
          usSize: result.usSize,
          diameter: result.diameter,
        });
      }

      setResult(result);

      setActiveSheet("result");
    } catch (error) {
      console.error(error);

      await analytics.logAnalysisFailed(
        error instanceof Error
          ? error.message
          : "Unknown error"
      );

      setResult({
        error: "Unexpected error occurred.",
      });

      setActiveSheet("result");
    } finally {
      setLoading(false);
    }
  };

  const takePhoto = async () => {
    if (!cameraRef.current) {
      return;
    }

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 1,
      });

      if (!photo?.uri) {
        return;
      }

      await analytics.logPhotoTaken();

      await analyzeImage(photo.uri);
    } catch (error) {
      console.error(error);

      showCameraError("Camera", "Unable to take photo.");
    }
  };

  const openGallery = async () => {
    const webPickerPromise = Platform.OS === "web" ? pickImage() : null;
    await analytics.logGalleryOpened();
    try {
      const uri = await (webPickerPromise ?? pickImage());

      if (!uri) {
        return;
      }
      await analytics.logGalleryImageSelected();
      await analyzeImage(uri);
    } catch (error) {
      await analytics.logGalleryError(
        error instanceof Error
          ? error.message
          : "Unknown error"
      );
      console.error(error);

      showCameraError("Gallery", "Unable to open gallery.");
    }
  };

  if (!permission?.granted && Platform.OS !== "web") {
    return <View style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      {permission?.granted ? (
        <CameraView
          ref={cameraRef}
          style={StyleSheet.absoluteFill}
          facing="back"
        />
      ) : (
        <CameraPermissionNotice onRequestPermission={requestPermission} />
      )}

      <CameraOverlay
        mode={mode}
        onSettingsPress={async () => {
          await analytics.logSettingsOpened();
          router.push("/settings");
        }}
      />

      <CameraControls
        bottomInset={insets.bottom}
        onTakePhoto={takePhoto}
        onGalleryPress={openGallery}
        onModePress={() => setActiveSheet("mode")}
      />

      <BottomSheet
        index={activeSheet === "settings" ? 0 : -1}
        snapPoints={["55%"]}
        onClose={() => setActiveSheet("none")}
      >
        <SettingsSheet
          onLanguagePress={() => router.push("/language")}
          onGuidePress={() => router.push("/photo-guide")}
          onPrivacyPress={() => setSettingsDialog("webDemo")}
          onAboutPress={() => setSettingsDialog("about")}
        />
      </BottomSheet>

      <BottomSheet
        index={activeSheet === "mode" ? 0 : -1}
        snapPoints={["35%"]}
        onClose={() => setActiveSheet("none")}
      >
        <ModeSheet
          mode={mode}
          onSelectMode={async (newMode) => {
            setMode(newMode);
            setActiveSheet("none");
            await analytics.logModeChanged(newMode);
          }}
        />
      </BottomSheet>

      <BottomSheet
        index={activeSheet === "result" ? 0 : -1}
        snapPoints={["65%"]}
        onClose={() => setActiveSheet("none")}
      >
        <ResultSheet
          onClose={() => setActiveSheet("none")}
        />
      </BottomSheet>

      <LoadingModal visible={loading} />
      <SettingsInfoDialog
        visible={settingsDialog !== null}
        kind={settingsDialog ?? "webDemo"}
        onClose={() => setSettingsDialog(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
});
