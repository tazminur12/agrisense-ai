import type { DiseaseReportRecord } from "@/lib/db/disease";
import type { DiseaseHistoryReport } from "@/components/disease-detection/disease-detection-data";
import type { FarmDiseaseReport } from "@/components/farms/farms-data";
import { toDateString } from "@/lib/farms/constants";

export function serializeDiseaseHistoryReport(
  report: DiseaseReportRecord
): DiseaseHistoryReport {
  return {
    id: report.id,
    imageUrl: report.imageUrl,
    farmId: report.farmId ?? "",
    farmNameBn: report.farm?.name ?? "—",
    farmNameEn: report.farm?.name ?? "—",
    cropId: report.cropId,
    cropNameBn: report.cropNameBn,
    cropNameEn: report.cropNameEn,
    detectedAt: report.detectedAt.toISOString(),
    diseaseName: {
      bn: report.diseaseNameBn,
      en: report.diseaseNameEn,
    },
    confidence: report.confidence,
    cause: {
      bn: report.causeBn,
      en: report.causeEn,
    },
    treatment: {
      bn: report.treatmentBn,
      en: report.treatmentEn,
    },
    pesticide: {
      bn: report.pesticideBn,
      en: report.pesticideEn,
    },
  };
}

export function serializeFarmDiseaseReport(report: {
  id: string;
  diseaseNameBn: string;
  diseaseNameEn: string;
  detectedAt: Date;
  confidence: number;
}): FarmDiseaseReport {
  return {
    id: report.id,
    diseaseBn: report.diseaseNameBn,
    diseaseEn: report.diseaseNameEn,
    date: toDateString(report.detectedAt),
    confidence: report.confidence,
  };
}
