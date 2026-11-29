import { z } from "npm:zod";

export const analysisSchema = z.object({
  euSize: z.number().nullable(),
  usSize: z.number().nullable(),
  diameter: z.number().nullable(),
  error: z.string().nullable(),
});

export type AnalysisResult = z.infer<typeof analysisSchema>;