export interface FingerAnalysis {
  euSize: number | null;
  usSize: number | null;
  diameter: number | null;
  error?: null;
}

export interface AnalysisError {
  error: string;
}

export interface AnalysisFailure extends AnalysisError {
  euSize: number | null;
  usSize: number | null;
  diameter: number | null;
}

export type AnalysisResult =
  | FingerAnalysis
  | AnalysisError
  | AnalysisFailure;