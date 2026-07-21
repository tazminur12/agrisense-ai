import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import { DEFAULT_FARM_THUMBNAIL } from "@/lib/farms/constants";

export const farmWithRelations = {
  expenses: { orderBy: { date: "desc" as const } },
  workers: { orderBy: { name: "asc" as const } },
  harvests: { orderBy: { date: "desc" as const } },
  inventory: { orderBy: { nameEn: "asc" as const } },
  journalEntries: { orderBy: { date: "desc" as const } },
  diseaseReports: {
    orderBy: { detectedAt: "desc" as const },
    take: 20,
  },
} satisfies Prisma.FarmInclude;

export type FarmRecord = Prisma.FarmGetPayload<{
  include: typeof farmWithRelations;
}>;

function parseDate(value: string): Date {
  return new Date(`${value}T00:00:00.000Z`);
}

export async function findFarmsByOwnerId(ownerId: string): Promise<FarmRecord[]> {
  return prisma.farm.findMany({
    where: { ownerId },
    include: farmWithRelations,
    orderBy: { createdAt: "desc" },
  });
}

export async function findFarmByIdForOwner(
  farmId: string,
  ownerId: string
): Promise<FarmRecord | null> {
  return prisma.farm.findFirst({
    where: { id: farmId, ownerId },
    include: farmWithRelations,
  });
}

export interface CreateFarmInput {
  name: string;
  location: string;
  landSize: number;
  landUnit: string;
  soilType: string;
}

export async function createFarm(ownerId: string, input: CreateFarmInput) {
  return prisma.farm.create({
    data: {
      ownerId,
      name: input.name,
      location: input.location,
      landSize: input.landSize,
      landUnit: input.landUnit,
      soilType: input.soilType,
      thumbnailUrl: DEFAULT_FARM_THUMBNAIL,
    },
    include: farmWithRelations,
  });
}

export async function updateFarmMeta(
  farmId: string,
  ownerId: string,
  input: CreateFarmInput
) {
  await assertFarmOwner(farmId, ownerId);
  return prisma.farm.update({
    where: { id: farmId },
    data: {
      name: input.name,
      location: input.location,
      landSize: input.landSize,
      landUnit: input.landUnit,
      soilType: input.soilType,
    },
    include: farmWithRelations,
  });
}

export interface ExpenseInput {
  date: string;
  category: string;
  amount: number;
  note?: string;
}

export async function addFarmExpense(farmId: string, ownerId: string, input: ExpenseInput) {
  await assertFarmOwner(farmId, ownerId);
  await prisma.farmExpense.create({
    data: {
      farmId,
      date: parseDate(input.date),
      category: input.category,
      amount: input.amount,
      note: input.note ?? "",
    },
  });
  return findFarmByIdForOwner(farmId, ownerId);
}

export interface WorkerInput {
  name: string;
  roleBn: string;
  roleEn: string;
  phone: string;
  dailyWage: number;
  status: string;
}

export async function addFarmWorker(farmId: string, ownerId: string, input: WorkerInput) {
  await assertFarmOwner(farmId, ownerId);
  await prisma.farmWorker.create({
    data: {
      farmId,
      name: input.name,
      roleBn: input.roleBn,
      roleEn: input.roleEn,
      phone: input.phone,
      dailyWage: input.dailyWage,
      status: input.status,
    },
  });
  return findFarmByIdForOwner(farmId, ownerId);
}

export async function updateFarmWorkerAttendance(
  farmId: string,
  ownerId: string,
  workerId: string,
  presentToday: boolean
) {
  await assertFarmOwner(farmId, ownerId);
  await prisma.farmWorker.updateMany({
    where: { id: workerId, farmId },
    data: { presentToday },
  });
  return findFarmByIdForOwner(farmId, ownerId);
}

export interface HarvestInput {
  cropBn: string;
  cropEn: string;
  date: string;
  quantity: number;
  unit: string;
  qualityGrade: string;
}

export async function addHarvestRecord(farmId: string, ownerId: string, input: HarvestInput) {
  await assertFarmOwner(farmId, ownerId);
  await prisma.$transaction([
    prisma.harvestRecord.create({
      data: {
        farmId,
        cropBn: input.cropBn,
        cropEn: input.cropEn,
        date: parseDate(input.date),
        quantity: input.quantity,
        unit: input.unit,
        qualityGrade: input.qualityGrade,
      },
    }),
    prisma.farm.update({
      where: { id: farmId },
      data: {
        currentCropBn: input.cropBn,
        currentCropEn: input.cropEn,
      },
    }),
  ]);
  return findFarmByIdForOwner(farmId, ownerId);
}

export interface InventoryInput {
  nameBn: string;
  nameEn: string;
  category: string;
  quantity: number;
  unitBn: string;
  unitEn: string;
  lowStockThreshold: number;
}

export async function addInventoryItem(
  farmId: string,
  ownerId: string,
  input: InventoryInput
) {
  await assertFarmOwner(farmId, ownerId);
  await prisma.inventoryItem.create({
    data: {
      farmId,
      nameBn: input.nameBn,
      nameEn: input.nameEn,
      category: input.category,
      quantity: input.quantity,
      unitBn: input.unitBn,
      unitEn: input.unitEn,
      lowStockThreshold: input.lowStockThreshold,
    },
  });
  return findFarmByIdForOwner(farmId, ownerId);
}

export interface JournalInput {
  imageUrl: string;
  caption: string;
  cropStage: string;
  date: string;
  linkedDiseaseReportId?: string;
}

export async function addJournalEntry(farmId: string, ownerId: string, input: JournalInput) {
  await assertFarmOwner(farmId, ownerId);
  await prisma.farmJournalEntry.create({
    data: {
      farmId,
      imageUrl: input.imageUrl,
      caption: input.caption,
      cropStage: input.cropStage,
      date: parseDate(input.date),
      linkedDiseaseReportId: input.linkedDiseaseReportId,
    },
  });
  return findFarmByIdForOwner(farmId, ownerId);
}

export async function updateJournalEntry(
  farmId: string,
  ownerId: string,
  entryId: string,
  input: Pick<JournalInput, "caption" | "cropStage">
) {
  await assertFarmOwner(farmId, ownerId);
  await prisma.farmJournalEntry.updateMany({
    where: { id: entryId, farmId },
    data: {
      caption: input.caption,
      cropStage: input.cropStage,
    },
  });
  return findFarmByIdForOwner(farmId, ownerId);
}

export async function deleteJournalEntry(
  farmId: string,
  ownerId: string,
  entryId: string
) {
  await assertFarmOwner(farmId, ownerId);
  await prisma.farmJournalEntry.deleteMany({
    where: { id: entryId, farmId },
  });
  return findFarmByIdForOwner(farmId, ownerId);
}

async function assertFarmOwner(farmId: string, ownerId: string) {
  const farm = await prisma.farm.findFirst({
    where: { id: farmId, ownerId },
    select: { id: true },
  });
  if (!farm) {
    throw new Error("farm_not_found");
  }
}
