"use client";

import { ChevronRight } from "lucide-react";
import type { RegionFarmer } from "@/components/officer/officer-data";
import { Badge } from "@/components/ui/badge";
import { formatDisplayDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

const HEALTH_VARIANT = {
  healthy: "success",
  at_risk: "warning",
  critical: "danger",
} as const;

const HEALTH_KEY = {
  healthy: "officer.healthHealthy",
  at_risk: "officer.healthAtRisk",
  critical: "officer.healthCritical",
} as const;

interface OfficerRegionFarmerCardProps {
  farmer: RegionFarmer;
  onSelect: () => void;
}

export function OfficerRegionFarmerCard({ farmer, onSelect }: OfficerRegionFarmerCardProps) {
  const { t, lang } = useLanguage();

  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex w-full items-start gap-3 rounded-2xl border border-krishi-mist/80 bg-krishi-rice/30 p-4 text-left transition-all hover:border-krishi-soil/25 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-soil focus-visible:ring-offset-2 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/50"
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {lang === "bn" ? farmer.farmerNameBn : farmer.farmerNameEn}
          </p>
          <Badge variant={HEALTH_VARIANT[farmer.healthStatus]} className="shrink-0">
            {t(HEALTH_KEY[farmer.healthStatus])}
          </Badge>
        </div>
        <p className="mt-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {lang === "bn" ? farmer.farmNameBn : farmer.farmNameEn}
        </p>
        <p className="mt-2 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
          {lang === "bn"
            ? `${farmer.villageBn} · ${farmer.currentCropBn}`
            : `${farmer.villageEn} · ${farmer.currentCropEn}`}
        </p>
        {farmer.lastReportDate ? (
          <p className="mt-1 text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
            {t("officer.colLastReport")}:{" "}
            {formatDisplayDate(new Date(farmer.lastReportDate), lang)}
          </p>
        ) : null}
      </div>
      <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-krishi-ink/30 dark:text-krishi-dark-text/30" />
    </button>
  );
}
