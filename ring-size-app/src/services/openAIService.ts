import { SUPABASE_EDGE_FUNCTION_ANALYZE } from "@/constants/supabase";
import { supabase } from "@/lib/supabase";
import { compressImage, imageToBase64 } from "@/services/imageService";
import type { AnalysisResult } from "@/types/analysis";
import { getCurrentLanguage } from "@/services/languageService";

async function analyzeImage(
  uri: string,
  mode: "finger" | "ring",
): Promise<AnalysisResult> {
  try {
    const compressedUri = await compressImage(uri);
    const imageBase64 = await imageToBase64(compressedUri);

    const { data, error } = await supabase.functions.invoke(
      SUPABASE_EDGE_FUNCTION_ANALYZE,
      {
        body: {
          mode,
          imageBase64,
          language: getCurrentLanguage(),
        },
      },
    );

    console.log("Supabase error:", error);
    console.log("Supabase data:", data);

    if (error) {
      console.log(JSON.stringify(error, null, 2));

      return {
        euSize: null,
        usSize: null,
        diameter: null,
        error:
          error.message?.trim() ??
          "Unable to analyze the image. Please try again.",
      };
    }

    if (!data) {
      return {
        euSize: null,
        usSize: null,
        diameter: null,
        error: "The server returned an empty response.",
      };
    }

    return data as AnalysisResult;
  } catch (error) {
    console.error(error);

    const result = {
      euSize: null,
      usSize: null,
      diameter: null,
      error: "Unexpected error while communicating with the server.",
    };

    return result;
  }
}

export function analyzeFinger(uri: string) {
  return analyzeImage(uri, "finger");
}

export function analyzeRing(uri: string) {
  return analyzeImage(uri, "ring");
}