import type {
  CropPlanningInput,
  CropRecommendation,
  SavedCropPlan,
} from "@/components/crop-planning/crop-planning-data";
import { isSupabaseConfigured } from "@/lib/platform-demo";

export async function analyzeCropPlanOnApi(
  input: CropPlanningInput & { farmId?: string | null }
): Promise<CropRecommendation[]> {
  if (!isSupabaseConfigured()) {
    const { simulateCropPlanning } = await import(
      "@/components/crop-planning/crop-planning-data"
    );
    return simulateCropPlanning(input);
  }

  const response = await fetch("/api/crop-planning/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
    credentials: "same-origin",
  });

  if (!response.ok) {
    throw new Error("analyze_failed");
  }

  const data = (await response.json()) as {
    recommendations?: CropRecommendation[];
  };
  return data.recommendations ?? [];
}

export async function fetchCropPlansFromApi(): Promise<SavedCropPlan[]> {
  if (!isSupabaseConfigured()) return [];

  const response = await fetch("/api/crop-planning/plans", {
    credentials: "same-origin",
  });
  if (!response.ok) return [];

  const data = (await response.json()) as { plans?: SavedCropPlan[] };
  return data.plans ?? [];
}

export async function saveCropPlanOnApi(payload: {
  farmId?: string | null;
  locationId: string;
  landSize: number;
  landUnit: string;
  season: string;
  soilType?: string | null;
  budget?: number | null;
  cropId?: string;
  chosenCropBn: string;
  chosenCropEn: string;
  estimatedProfit: number;
  estimatedCost?: number;
  expectedYieldValue?: number;
  expectedYieldUnitBn?: string;
  expectedYieldUnitEn?: string;
  roi?: number;
  matchScore?: number;
  costBreakdown?: CropRecommendation["costBreakdown"];
  timeline?: CropRecommendation["timeline"];
  riskFactors?: CropRecommendation["riskFactors"];
  recommendations?: CropRecommendation[];
}): Promise<SavedCropPlan | null> {
  if (!isSupabaseConfigured()) return null;

  const response = await fetch("/api/crop-planning/plans", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    credentials: "same-origin",
  });

  if (!response.ok) return null;
  const data = (await response.json()) as { plan?: SavedCropPlan };
  return data.plan ?? null;
}

export async function deleteCropPlanOnApi(planId: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;

  const response = await fetch(`/api/crop-planning/plans/${planId}`, {
    method: "DELETE",
    credentials: "same-origin",
  });
  return response.ok;
}
