import type { CropPlanRecord } from "@/lib/db/crop-planning";
import type {
  Season,
  SavedCropPlan,
} from "@/components/crop-planning/crop-planning-data";
import type { LandUnit } from "@/components/farms/farms-data";

export function serializeSavedCropPlan(plan: CropPlanRecord): SavedCropPlan & {
  farmId?: string;
  farmName?: string;
} {
  return {
    id: plan.id,
    createdAt: plan.createdAt.toISOString(),
    locationId: plan.locationId,
    landSize: plan.landSize,
    landUnit: plan.landUnit as LandUnit,
    season: plan.season as Season,
    chosenCrop: {
      bn: plan.chosenCropBn,
      en: plan.chosenCropEn,
    },
    estimatedProfit: plan.estimatedProfit,
    farmId: plan.farmId ?? undefined,
    farmName: plan.farm?.name,
  };
}
