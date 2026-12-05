import * as React from "react";
import { StyleSheet, View } from "react-native";

import { CameraMode } from "@/types/camera";

type CameraFrameProps = {
  mode: CameraMode;
};

export default function CameraFrame({ mode }: CameraFrameProps) {
  return React.createElement(
    View,
    {
      style: [
        styles.frame,
        mode === "finger" ? styles.fingerFrame : styles.ringFrame,
      ],
    },
    React.createElement(View, { style: [styles.corner, styles.topLeft] }),
    React.createElement(View, { style: [styles.corner, styles.topRight] }),
    React.createElement(View, { style: [styles.corner, styles.bottomLeft] }),
    React.createElement(View, { style: [styles.corner, styles.bottomRight] })
  );
}

const styles = StyleSheet.create({
  frame: {
    justifyContent: "center",
    alignItems: "center",
  },

  fingerFrame: {
    width: 260,
    height: 360,
  },

  ringFrame: {
    width: 260,
    height: 260,
    borderRadius: 130,
  },

  corner: {
    position: "absolute",
    width: 40,
    height: 40,
    borderColor: "white",
  },

  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 12,
  },

  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 12,
  },

  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 12,
  },

  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 12,
  },
});