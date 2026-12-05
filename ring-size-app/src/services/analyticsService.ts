import { trackEvent } from "@/services/analyticsClient";

type EventParams = Record<
  string,
  string | number | boolean | null | undefined
>;

class AnalyticsService {
  /**
   * Generic event logger.
   */
  async logEvent(
    eventName: string,
    params?: EventParams,
  ): Promise<void> {
    await trackEvent(eventName, params);
  }

  /**
   * App lifecycle
   */
  async logAppStarted() {
    await this.logEvent("app_started");
  }

  /**
   * Welcome screen
   */
  async logContinueClicked() {
    await this.logEvent("continue_clicked");
  }

  /**
   * Camera
   */

  async logCameraError(message: string) {
    await this.logEvent("camera_error", {
      message,
    });
  }

  async logCameraOpened() {
    await this.logEvent("camera_opened");
  }

  async logPhotoTaken() {
    await this.logEvent("photo_taken");
  }

  async logPhotoRetaken() {
    await this.logEvent("photo_retaken");
  }
  /**
   * Gallery
   */
  async logGalleryOpened() {
    await this.logEvent("gallery_opened");
  }
  async logGalleryError(message: string) {
  await this.logEvent("gallery_error", {
    message,
  });
}

  async logGalleryImageSelected() {
    await this.logEvent("gallery_image_selected");
  }

  /**
  *Select mode
  */
  async logModeChanged(mode: "finger" | "ring") {
    await this.logEvent("mode_changed", {
      mode,
    });
  }

  /**
   * setting
  */
  async logSettingsOpened() {
    await this.logEvent("settings_opened");
  }

  /**
   * language
   */

  async logLanguageChanged(language: string) {
  await this.logEvent("language_changed", {
    language,
  });
}

  /**
   * AI Analysis
   */
  async logAnalysisStarted() {
    await this.logEvent("analysis_started");
  }

  async logAnalysisCompleted(data: {
    euSize: number | null;
    usSize: number | null;
    diameter: number | null;
  }) {
    await this.logEvent("analysis_completed", data);
  }

  async logAnalysisFailed(reason: string) {
    await this.logEvent("analysis_failed", {
      reason,
    });
  }



  /**
   * Result screen
   */
  async logResultViewed() {
    await this.logEvent("result_viewed");
  }

  async logResultShared() {
    await this.logEvent("result_shared");
  }
}

export default new AnalyticsService();