import openai from "./openai.ts";

import { Language } from "./constants/languages.ts";

import { languagePrompt } from "./prompts/languagePrompt.ts";
import { fingerPrompt } from "./prompts/fingerPrompt.ts";
import { ringPrompt } from "./prompts/ringPrompt.ts";

import {
  analysisSchema,
  AnalysisResult,
} from "./schema/analysis.ts";

import { zodTextFormat } from "jsr:@openai/openai/helpers/zod";

async function analyze(
  imageBase64: string,
  prompt: string,
  language: Language,
): Promise<AnalysisResult> {
  const response = await openai.responses.parse({
    model: "gpt-5",
    input: [
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: `${languagePrompt(language)}\n\n${prompt}`,
          },
          {
            type: "input_image",
            image_url: `data:image/jpeg;base64,${imageBase64}`,
            detail: "high",
          },
        ],
      },
    ],
    text: {
      format: zodTextFormat(
        analysisSchema,
        "ring_analysis",
      ),
    },
  });

  return response.output_parsed;
}

export function analyzeFinger(
  imageBase64: string,
  language: Language,
): Promise<AnalysisResult> {
  return analyze(imageBase64, fingerPrompt, language);
}

export function analyzeRing(
  imageBase64: string,
  language: Language,
): Promise<AnalysisResult> {
  return analyze(imageBase64, ringPrompt, language);
}