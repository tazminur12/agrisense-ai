import { z } from "zod";
import type { TranslationKey } from "@/lib/translations";

type TranslateFn = (key: TranslationKey) => string;

export function createFarmSchema(t: TranslateFn) {
  return z.object({
    name: z.string().min(1, t("farms.errorNameRequired")).min(2, t("farms.errorNameMin")),
    location: z.string().min(1, t("farms.errorLocationRequired")),
    landSize: z
      .number({ error: t("farms.errorLandSizeRequired") })
      .positive(t("farms.errorLandSizePositive")),
    landUnit: z.enum(["bigha", "acre", "hectare"]),
    soilType: z.enum(["clay", "loam", "sandy", "silt"]),
  });
}

export type FarmFormValues = z.infer<ReturnType<typeof createFarmSchema>>;

export function createExpenseSchema(t: TranslateFn) {
  return z.object({
    date: z.string().min(1, t("farms.errorDateRequired")),
    category: z.enum(["fertilizer", "seeds", "labor", "pesticide", "other"]),
    amount: z
      .number({ error: t("farms.errorAmountRequired") })
      .positive(t("farms.errorAmountPositive")),
    note: z.string().optional(),
  });
}

export type ExpenseFormValues = z.infer<ReturnType<typeof createExpenseSchema>>;

export function createWorkerSchema(t: TranslateFn) {
  return z.object({
    name: z.string().min(1, t("farms.errorWorkerNameRequired")),
    roleBn: z.string().min(1, t("farms.errorRoleRequired")),
    roleEn: z.string().min(1, t("farms.errorRoleRequired")),
    phone: z
      .string()
      .min(1, t("farms.errorPhoneRequired"))
      .regex(/^01[3-9]\d{8}$/, t("farms.errorPhoneInvalid")),
    dailyWage: z
      .number({ error: t("farms.errorWageRequired") })
      .positive(t("farms.errorWagePositive")),
    status: z.enum(["active", "inactive"]),
  });
}

export type WorkerFormValues = z.infer<ReturnType<typeof createWorkerSchema>>;

export function createHarvestSchema(t: TranslateFn) {
  return z.object({
    cropBn: z.string().min(1, t("farms.errorCropRequired")),
    cropEn: z.string().min(1, t("farms.errorCropRequired")),
    date: z.string().min(1, t("farms.errorDateRequired")),
    quantity: z
      .number({ error: t("farms.errorQuantityRequired") })
      .positive(t("farms.errorQuantityPositive")),
    unit: z.enum(["kg", "mon", "ton"]),
    qualityGrade: z.string().min(1, t("farms.errorGradeRequired")),
  });
}

export type HarvestFormValues = z.infer<ReturnType<typeof createHarvestSchema>>;

export function createInventorySchema(t: TranslateFn) {
  return z.object({
    nameBn: z.string().min(1, t("farms.errorItemNameRequired")),
    nameEn: z.string().min(1, t("farms.errorItemNameRequired")),
    category: z.enum(["seed", "fertilizer", "tool", "pesticide"]),
    quantity: z
      .number({ error: t("farms.errorQuantityRequired") })
      .min(0, t("farms.errorQuantityMin")),
    unitBn: z.string().min(1, t("farms.errorUnitRequired")),
    unitEn: z.string().min(1, t("farms.errorUnitRequired")),
    lowStockThreshold: z
      .number({ error: t("farms.errorThresholdRequired") })
      .min(0, t("farms.errorThresholdMin")),
  });
}

export type InventoryFormValues = z.infer<ReturnType<typeof createInventorySchema>>;
