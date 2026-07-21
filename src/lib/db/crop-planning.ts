import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export type CropPlanRecord = Prisma.CropPlanGetPayload<{
  include: { farm: { select: { id: true; name: true } } };
}>;

export interface CreateCropPlanInput {
  userId: string;
  farmId?: string | null;
  locationId: string;
  landSize: number;
  landUnit: string;
  season: string;
  soilType?: string | null;
  budget?: number | null;
  cropId?: string | null;
  chosenCropBn: string;
  chosenCropEn: string;
  estimatedProfit: number;
  estimatedCost?: number | null;
  expectedYieldValue?: number | null;
  expectedYieldUnitBn?: string | null;
  expectedYieldUnitEn?: string | null;
  roi?: number | null;
  matchScore?: number | null;
  costSeeds?: number | null;
  costFertilizer?: number | null;
  costLabor?: number | null;
  costPesticide?: number | null;
  costIrrigation?: number | null;
  plantingWeek?: number | null;
  careWeeks?: number | null;
  harvestWeek?: number | null;
  riskFactorsBn?: string[];
  riskFactorsEn?: string[];
  recommendations?: Prisma.InputJsonValue;
}

export async function findCropPlansByUser(userId: string): Promise<CropPlanRecord[]> {
  return prisma.cropPlan.findMany({
    where: { userId },
    include: {
      farm: { select: { id: true, name: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function createCropPlan(input: CreateCropPlanInput) {
  if (input.farmId) {
    const farm = await prisma.farm.findFirst({
      where: { id: input.farmId, ownerId: input.userId },
      select: { id: true },
    });
    if (!farm) {
      throw new Error("farm_not_found");
    }
  }

  return prisma.cropPlan.create({
    data: {
      userId: input.userId,
      farmId: input.farmId ?? null,
      locationId: input.locationId,
      landSize: input.landSize,
      landUnit: input.landUnit,
      season: input.season,
      soilType: input.soilType ?? null,
      budget: input.budget ?? null,
      cropId: input.cropId ?? null,
      chosenCropBn: input.chosenCropBn,
      chosenCropEn: input.chosenCropEn,
      estimatedProfit: input.estimatedProfit,
      estimatedCost: input.estimatedCost ?? null,
      expectedYieldValue: input.expectedYieldValue ?? null,
      expectedYieldUnitBn: input.expectedYieldUnitBn ?? null,
      expectedYieldUnitEn: input.expectedYieldUnitEn ?? null,
      roi: input.roi ?? null,
      matchScore: input.matchScore ?? null,
      costSeeds: input.costSeeds ?? null,
      costFertilizer: input.costFertilizer ?? null,
      costLabor: input.costLabor ?? null,
      costPesticide: input.costPesticide ?? null,
      costIrrigation: input.costIrrigation ?? null,
      plantingWeek: input.plantingWeek ?? null,
      careWeeks: input.careWeeks ?? null,
      harvestWeek: input.harvestWeek ?? null,
      riskFactorsBn: input.riskFactorsBn ?? [],
      riskFactorsEn: input.riskFactorsEn ?? [],
      recommendations: input.recommendations,
    },
    include: {
      farm: { select: { id: true, name: true } },
    },
  });
}

export async function deleteCropPlan(planId: string, userId: string) {
  const result = await prisma.cropPlan.deleteMany({
    where: { id: planId, userId },
  });
  if (result.count === 0) {
    throw new Error("plan_not_found");
  }
}
