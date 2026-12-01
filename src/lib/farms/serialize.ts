import type { FarmRecord } from "@/lib/db/farms";
import { DEFAULT_FARM_THUMBNAIL, toDateString } from "@/lib/farms/constants";
import type {
  CropStage,
  ExpenseCategory,
  Farm,
  HarvestUnit,
  InventoryCategory,
  LandUnit,
  SoilType,
  WorkerStatus,
} from "@/components/farms/farms-data";
import { enrichFarmWithGeo } from "@/lib/geo/farm-geo";

export function serializeFarm(farm: FarmRecord): Farm {
  return enrichFarmWithGeo({
    id: farm.id,
    name: farm.name,
    location: farm.location,
    landSize: farm.landSize,
    landUnit: farm.landUnit as LandUnit,
    soilType: farm.soilType as SoilType,
    currentCropBn: farm.currentCropBn,
    currentCropEn: farm.currentCropEn,
    thumbnailUrl: farm.thumbnailUrl ?? DEFAULT_FARM_THUMBNAIL,
    expenses: farm.expenses.map((expense) => ({
      id: expense.id,
      date: toDateString(expense.date),
      category: expense.category as ExpenseCategory,
      amount: expense.amount,
      note: expense.note,
    })),
    workers: farm.workers.map((worker) => ({
      id: worker.id,
      name: worker.name,
      roleBn: worker.roleBn,
      roleEn: worker.roleEn,
      phone: worker.phone,
      dailyWage: worker.dailyWage,
      status: worker.status as WorkerStatus,
      presentToday: worker.presentToday,
    })),
    harvests: farm.harvests.map((harvest) => ({
      id: harvest.id,
      cropBn: harvest.cropBn,
      cropEn: harvest.cropEn,
      date: toDateString(harvest.date),
      quantity: harvest.quantity,
      unit: harvest.unit as HarvestUnit,
      qualityGrade: harvest.qualityGrade,
    })),
    inventory: farm.inventory.map((item) => ({
      id: item.id,
      nameBn: item.nameBn,
      nameEn: item.nameEn,
      category: item.category as InventoryCategory,
      quantity: item.quantity,
      unitBn: item.unitBn,
      unitEn: item.unitEn,
      lowStockThreshold: item.lowStockThreshold,
    })),
    journalEntries: farm.journalEntries.map((entry) => ({
      id: entry.id,
      farmId: entry.farmId,
      imageUrl: entry.imageUrl,
      caption: entry.caption,
      cropStage: entry.cropStage as CropStage,
      date: toDateString(entry.date),
      linkedDiseaseReportId: entry.linkedDiseaseReportId ?? undefined,
    })),
    diseaseReports: farm.diseaseReports.map((report) => ({
      id: report.id,
      diseaseBn: report.diseaseNameBn,
      diseaseEn: report.diseaseNameEn,
      date: toDateString(report.detectedAt),
      confidence: report.confidence,
    })),
    weatherAlerts: [],
  });
}

export function serializeFarms(farms: FarmRecord[]): Farm[] {
  return farms.map(serializeFarm);
}
