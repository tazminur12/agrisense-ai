import type { TranslationKey } from "@/lib/translations";
import type { FarmHealthStatus } from "@/components/admin/admin-data";

export const FARM_UNIT_KEYS: Record<string, TranslationKey> = {
  bigha: "farms.unitBigha",
  acre: "farms.unitAcre",
  hectare: "farms.unitHectare",
};

export function formatFarmLandUnit(
  unit: string,
  t: (k: TranslationKey) => string
): string {
  const key = FARM_UNIT_KEYS[unit];
  return key ? t(key) : unit;
}

export const HEALTH_STATUS_KEYS: Record<
  FarmHealthStatus,
  "admin.farmHealthHealthy" | "admin.farmHealthWatch" | "admin.farmHealthAlert"
> = {
  healthy: "admin.farmHealthHealthy",
  watch: "admin.farmHealthWatch",
  alert: "admin.farmHealthAlert",
};

export const HEALTH_STATUS_VARIANT: Record<
  FarmHealthStatus,
  "success" | "warning" | "danger"
> = {
  healthy: "success",
  watch: "warning",
  alert: "danger",
};

export const SEVERITY_VARIANT: Record<
  "mild" | "moderate" | "severe",
  "secondary" | "warning" | "danger"
> = {
  mild: "secondary",
  moderate: "warning",
  severe: "danger",
};

export const SEVERITY_KEYS: Record<
  "mild" | "moderate" | "severe",
  "admin.severityMild" | "admin.severityModerate" | "admin.severitySevere"
> = {
  mild: "admin.severityMild",
  moderate: "admin.severityModerate",
  severe: "admin.severitySevere",
};
