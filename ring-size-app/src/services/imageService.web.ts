import * as ImageManipulator from "expo-image-manipulator";

export async function compressImage(uri: string): Promise<string> {
  try {
    const result = await ImageManipulator.manipulateAsync(
      uri,
      [{ resize: { width: 1200 } }],
      {
        compress: 0.8,
        format: ImageManipulator.SaveFormat.JPEG,
      },
    );

    return result.uri;
  } catch (error) {
    console.error("Image compression failed:", error);
    throw error;
  }
}

export async function imageToBase64(uri: string): Promise<string> {
  try {
    const response = await fetch(uri);

    if (!response.ok) {
      throw new Error(`Unable to read image data (${response.status}).`);
    }

    const image = await response.blob();

    return await new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onerror = () => {
        reject(reader.error ?? new Error("Unable to read image data."));
      };

      reader.onload = () => {
        if (typeof reader.result !== "string") {
          reject(new Error("Unable to encode image data."));
          return;
        }

        const separator = reader.result.indexOf(",");

        if (separator < 0) {
          reject(new Error("The browser returned invalid image data."));
          return;
        }

        resolve(reader.result.slice(separator + 1));
      };

      reader.readAsDataURL(image);
    });
  } catch (error) {
    console.error("Base64 conversion failed:", error);
    throw error;
  }
}
