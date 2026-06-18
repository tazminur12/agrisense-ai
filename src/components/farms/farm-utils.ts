import type { Language } from "@/types";
import type { TranslationKey } from "@/lib/translations";
import type {
  ExpenseCategory,
  HarvestUnit,
  InventoryCategory,
  LandUnit,
  SoilType,
} from "@/components/farms/farms-data";
import { formatNumber } from "@/lib/format-date";

export const LAND_UNIT_KEYS: Record<LandUnit, TranslationKey> = {
  bigha: "farms.unitBigha",
  acre: "farms.unitAcre",
  hectare: "farms.unitHectare",
};

export const SOIL_TYPE_KEYS: Record<SoilType, TranslationKey> = {
  clay: "farms.soilClay",
  loam: "farms.soilLoam",
  sandy: "farms.soilSandy",
  silt: "farms.soilSilt",
};

export const EXPENSE_CATEGORY_KEYS: Record<ExpenseCategory, TranslationKey> = {
  fertilizer: "farms.catFertilizer",
  seeds: "farms.catSeeds",
  labor: "farms.catLabor",
  pesticide: "farms.catPesticide",
  other: "farms.catOther",
};

export const INVENTORY_CATEGORY_KEYS: Record<InventoryCategory, TranslationKey> = {
  seed: "farms.catSeed",
  fertilizer: "farms.catFertilizerInv",
  tool: "farms.catTool",
  pesticide: "farms.catPesticideInv",
};

export const HARVEST_UNIT_KEYS: Record<HarvestUnit, TranslationKey> = {
  kg: "farms.unitKg",
  mon: "farms.unitMon",
  ton: "farms.unitTon",
};

export function formatLandSize(
  size: number,
  unit: LandUnit,
  lang: Language,
  t: (key: TranslationKey) => string
): string {
  return `${formatNumber(size, lang)} ${t(LAND_UNIT_KEYS[unit])}`;
}

export function formatCurrency(amount: number, lang: Language): string {
  const formatted = formatNumber(amount, lang);
  return lang === "bn" ? `৳${formatted}` : `৳${formatted}`;
}

export function isCurrentMonth(dateStr: string): boolean {
  const d = new Date(dateStr);
  const now = new Date();
  return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
}

export const PIE_COLORS = [
  "var(--krishi-canopy)",
  "var(--krishi-leaf)",
  "var(--krishi-sprout)",
  "var(--krishi-sun)",
  "var(--krishi-soil)",
];
