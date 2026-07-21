import type { DiseaseAnalysisResult } from "@/components/disease-detection/disease-detection-data";

export interface DiseaseAnalysisMeta {
  slug: string;
  crop: string;
  isHealthy: boolean;
  isLowConfidence: boolean;
  topPredictions: Array<{
    slug: string;
    disease_en: string;
    disease_bn: string;
    confidence: number;
  }>;
  modelSource: string;
}

export type DiseaseAnalysisResponse = DiseaseAnalysisResult & {
  meta?: DiseaseAnalysisMeta;
};

export class DiseaseAnalysisError extends Error {
  code: string;

  constructor(code: string, message: string) {
    super(message);
    this.code = code;
    this.name = "DiseaseAnalysisError";
  }
}

export async function analyzeDiseaseImage(
  image: File,
  cropId: string,
): Promise<DiseaseAnalysisResponse> {
  const formData = new FormData();
  formData.append("image", image);
  formData.append("cropId", cropId);

  const response = await fetch("/api/disease/analyze", {
    method: "POST",
    body: formData,
  });

  const payload = (await response.json().catch(() => null)) as
    | (DiseaseAnalysisResponse & { error?: string; message?: string })
    | null;

  if (!response.ok || !payload) {
    throw new DiseaseAnalysisError(
      payload?.error ?? "ANALYSIS_FAILED",
      payload?.message ?? "Analysis failed.",
    );
  }

  return payload;
}
