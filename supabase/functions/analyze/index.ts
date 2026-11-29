import "@supabase/functions-js/edge-runtime.d.ts";

import { Language } from "../_shared/constants/languages.ts";
import {
  analyzeFinger,
  analyzeRing,
} from "../_shared/openAIService.ts";

Deno.serve(async (req) => {
  try {
    if (req.method !== "POST") {
      return Response.json(
        {
          error: "Method not allowed.",
        },
        {
          status: 405,
        },
      );
    }

    const {
      imageBase64,
      mode,
      language,
    }: {
      imageBase64?: string;
      mode?: "finger" | "ring";
      language?: Language;
    } = await req.json();

    if (!imageBase64 || !mode || !language) {
      return Response.json(
        {
          error: "imageBase64, mode and language are required.",
        },
        {
          status: 400,
        },
      );
    }

    const result =
      mode === "finger"
        ? await analyzeFinger(imageBase64, language)
        : await analyzeRing(imageBase64, language);

    return Response.json(result);
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error: error instanceof Error
          ? error.message
          : "Internal server error.",
      },
      {
        status: 500,
      },
    );
  }
});