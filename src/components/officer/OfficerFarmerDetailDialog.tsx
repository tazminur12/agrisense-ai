"use client";

import type { RegionFarmer } from "@/components/officer/officer-data";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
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

interface OfficerFarmerDetailDialogProps {
  farmer: RegionFarmer | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OfficerFarmerDetailDialog({
  farmer,
  open,
  onOpenChange,
}: OfficerFarmerDetailDialogProps) {
  const { t, lang } = useLanguage();

  if (!farmer) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg rounded-2xl">
        <DialogHeader>
          <DialogTitle>
            {lang === "bn" ? farmer.farmerNameBn : farmer.farmerNameEn}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid gap-3 rounded-xl border border-krishi-mist/80 bg-krishi-rice/40 p-4 text-sm dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
            <DetailRow label={t("officer.colFarm")}>
              {lang === "bn" ? farmer.farmNameBn : farmer.farmNameEn}
            </DetailRow>
            <DetailRow label={t("officer.colLocation")}>
              {lang === "bn"
                ? `${farmer.villageBn}, ${farmer.unionBn}`
                : `${farmer.villageEn}, ${farmer.unionEn}`}
            </DetailRow>
            <DetailRow label={t("officer.colCrop")}>
              {lang === "bn" ? farmer.currentCropBn : farmer.currentCropEn}
            </DetailRow>
            <DetailRow label={t("officer.colLastReport")}>
              {farmer.lastReportDate
                ? formatDisplayDate(new Date(farmer.lastReportDate), lang)
                : "—"}
            </DetailRow>
            <DetailRow label={t("officer.diseaseHistory")}>
              {formatNumber(farmer.diseaseHistoryCount, lang)} {t("officer.reports")}
            </DetailRow>
          </div>

          <Badge variant={HEALTH_VARIANT[farmer.healthStatus]} className="text-sm">
            {t(HEALTH_KEY[farmer.healthStatus])}
          </Badge>

          <p className="text-xs leading-relaxed text-krishi-ink/55 dark:text-krishi-dark-text/55">
            {t("officer.readOnlyProfile")}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
      <span className="shrink-0 text-xs font-semibold uppercase tracking-wide text-krishi-ink/45 dark:text-krishi-dark-text/45 sm:w-28">
        {label}
      </span>
      <span className="text-krishi-ink dark:text-krishi-dark-text">{children}</span>
    </div>
  );
}
