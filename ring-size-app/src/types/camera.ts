export type CameraMode = "finger" | "ring";

export type CameraFacing = "front" | "back";

export type CameraFlash = "off" | "on" | "auto";

export interface CameraState {
  mode: CameraMode;
  facing: CameraFacing;
  flash: CameraFlash;
}
