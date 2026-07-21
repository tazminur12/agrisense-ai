import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export type DiseaseReportRecord = Prisma.DiseaseReportGetPayload<{
  include: { farm: { select: { id: true; name: true } } };
}>;

export interface CreateDiseaseReportInput {
  userId: string;
  farmId?: string | null;
  cropId: string;
  cropNameBn: string;
  cropNameEn: string;
  imageUrl: string;
  diseaseSlug: string;
  diseaseNameBn: string;
  diseaseNameEn: string;
  confidence: number;
  isHealthy?: boolean;
  isLowConfidence?: boolean;
  causeBn: string;
  causeEn: string;
  treatmentBn: string[];
  treatmentEn: string[];
  pesticideBn: string;
  pesticideEn: string;
  topPredictions?: Prisma.InputJsonValue;
  modelSource?: string | null;
}

export async function findDiseaseReportsByUser(
  userId: string,
  options?: { farmId?: string; from?: Date; to?: Date }
): Promise<DiseaseReportRecord[]> {
  return prisma.diseaseReport.findMany({
    where: {
      userId,
      ...(options?.farmId ? { farmId: options.farmId } : {}),
      ...(options?.from || options?.to
        ? {
            detectedAt: {
              ...(options.from ? { gte: options.from } : {}),
              ...(options.to ? { lte: options.to } : {}),
            },
          }
        : {}),
    },
    include: {
      farm: { select: { id: true, name: true } },
    },
    orderBy: { detectedAt: "desc" },
  });
}

export async function createDiseaseReport(input: CreateDiseaseReportInput) {
  if (input.farmId) {
    const farm = await prisma.farm.findFirst({
      where: { id: input.farmId, ownerId: input.userId },
      select: { id: true },
    });
    if (!farm) {
      throw new Error("farm_not_found");
    }
  }

  return prisma.diseaseReport.create({
    data: {
      userId: input.userId,
      farmId: input.farmId ?? null,
      cropId: input.cropId,
      cropNameBn: input.cropNameBn,
      cropNameEn: input.cropNameEn,
      imageUrl: input.imageUrl,
      diseaseSlug: input.diseaseSlug,
      diseaseNameBn: input.diseaseNameBn,
      diseaseNameEn: input.diseaseNameEn,
      confidence: input.confidence,
      isHealthy: input.isHealthy ?? false,
      isLowConfidence: input.isLowConfidence ?? false,
      causeBn: input.causeBn,
      causeEn: input.causeEn,
      treatmentBn: input.treatmentBn,
      treatmentEn: input.treatmentEn,
      pesticideBn: input.pesticideBn,
      pesticideEn: input.pesticideEn,
      topPredictions: input.topPredictions,
      modelSource: input.modelSource ?? null,
    },
    include: {
      farm: { select: { id: true, name: true } },
    },
  });
}

export async function findDiseaseReportByIdForUser(
  reportId: string,
  userId: string
): Promise<DiseaseReportRecord | null> {
  return prisma.diseaseReport.findFirst({
    where: { id: reportId, userId },
    include: {
      farm: { select: { id: true, name: true } },
    },
  });
}
