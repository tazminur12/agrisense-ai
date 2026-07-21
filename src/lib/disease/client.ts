import type {
  DiseaseAnalysisResult,
  DiseaseHistoryReport,
} from "@/components/disease-detection/disease-detection-data";
import type { DiseaseAnalysisMeta } from "@/lib/disease/analyze";
import { isSupabaseConfigured } from "@/lib/platform-demo";

export async function fetchDiseaseReports(options?: {
  farmId?: string;
}): Promise<DiseaseHistoryReport[]> {
  if (!isSupabaseConfigured()) return [];

  const params = new URLSearchParams();
  if (options?.farmId) params.set("farmId", options.farmId);

  const response = await fetch(
    `/api/disease/reports${params.size ? `?${params}` : ""}`,
    { credentials: "same-origin" }
  );

  if (!response.ok) return [];
  const data = (await response.json()) as { reports?: DiseaseHistoryReport[] };
  return data.reports ?? [];
}

export async function saveDiseaseReport(input: {
  imageFile?: File | null;
  imageUrl?: string;
  farmId: string;
  cropId: string;
  cropNameBn: string;
  cropNameEn: string;
  result: DiseaseAnalysisResult;
  meta?: DiseaseAnalysisMeta;
}): Promise<DiseaseHistoryReport | null> {
  if (!isSupabaseConfigured()) return null;

  const payload = {
    farmId: input.farmId || null,
    cropId: input.cropId,
    cropNameBn: input.cropNameBn,
    cropNameEn: input.cropNameEn,
    diseaseSlug: input.meta?.slug ?? "unknown",
    diseaseNameBn: input.result.diseaseName.bn,
    diseaseNameEn: input.result.diseaseName.en,
    confidence: input.result.confidence,
    isHealthy: input.meta?.isHealthy ?? false,
    isLowConfidence: input.meta?.isLowConfidence ?? false,
    causeBn: input.result.cause.bn,
    causeEn: input.result.cause.en,
    treatmentBn: input.result.treatment.bn,
    treatmentEn: input.result.treatment.en,
    pesticideBn: input.result.pesticide.bn,
    pesticideEn: input.result.pesticide.en,
    topPredictions: input.meta?.topPredictions,
    modelSource: input.meta?.modelSource,
    ...(input.imageUrl && !input.imageFile ? { imageUrl: input.imageUrl } : {}),
  };

  if (input.imageFile) {
    const formData = new FormData();
    formData.append("image", input.imageFile);
    formData.append("payload", JSON.stringify(payload));

    const response = await fetch("/api/disease/reports", {
      method: "POST",
      body: formData,
      credentials: "same-origin",
    });

    if (!response.ok) return null;
    const data = (await response.json()) as { report?: DiseaseHistoryReport };
    return data.report ?? null;
  }

  const response = await fetch("/api/disease/reports", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    credentials: "same-origin",
  });

  if (!response.ok) return null;
  const data = (await response.json()) as { report?: DiseaseHistoryReport };
  return data.report ?? null;
}
