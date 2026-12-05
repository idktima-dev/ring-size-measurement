import { create } from "zustand";

import { AnalysisError, FingerAnalysis } from "@/types/analysis";

type AnalysisResult = FingerAnalysis | AnalysisError | null;

type AnalysisStore = {
  result: AnalysisResult;

  setResult: (result: AnalysisResult) => void;

  clearResult: () => void;
};

export const useAnalysisStore = create<AnalysisStore>((set) => ({
  result: null,

  setResult: (result) =>
    set({
      result,
    }),

  clearResult: () =>
    set({
      result: null,
    }),
}));
