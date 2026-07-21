"use client";

import Link from "next/link";
import { ChevronRight, MapPin, Sprout, User } from "lucide-react";
import type { AdminFarm } from "@/components/admin/admin-data";
import {
  formatFarmLandUnit,
  HEALTH_STATUS_KEYS,
  HEALTH_STATUS_VARIANT,
} from "@/components/admin/admin-farm-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface AdminFarmListCardProps {
  farm: AdminFarm;
}

export function AdminFarmListCard({ farm }: AdminFarmListCardProps) {
  const { lang, t } = useLanguage();
  const primaryCrop = lang === "bn" ? farm.primaryCropBn : farm.primaryCropEn;

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-krishi-mist bg-white shadow-sm transition-all hover:border-krishi-leaf/40 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:hover:border-krishi-leaf/30",
        farm.healthStatus === "alert" && "border-krishi-sun/40"
      )}
    >
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-krishi-sprout/10 blur-2xl"
        aria-hidden
      />

      <div className="relative p-4">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-krishi-canopy/10 text-lg font-semibold text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
              {farm.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <Link
                href={`/admin/farms/${farm.id}`}
                className="font-semibold text-krishi-ink transition-colors hover:text-krishi-canopy dark:text-krishi-dark-text dark:hover:text-krishi-sprout"
              >
                {farm.name}
              </Link>
              <p className="mt-0.5 font-mono text-[10px] text-krishi-ink/40 dark:text-krishi-dark-text/40">
                {farm.id}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <Badge variant={HEALTH_STATUS_VARIANT[farm.healthStatus]}>
                  {t(HEALTH_STATUS_KEYS[farm.healthStatus])}
                </Badge>
                {farm.diseaseReportCount > 0 && (
                  <Badge variant="warning">
                    {formatNumber(farm.diseaseReportCount, lang)}{" "}
                    {t("admin.colDiseaseReports")}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-1.5 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
          <p className="flex items-center gap-2">
            <User className="h-3.5 w-3.5 shrink-0 text-krishi-ink/35" />
            <Link
              href={`/admin/users/${farm.ownerId}`}
              className="truncate hover:text-krishi-canopy dark:hover:text-krishi-sprout"
            >
              {farm.ownerName}
            </Link>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-krishi-ink/35" />
            <span className="truncate">{farm.location}</span>
          </p>
          <p className="flex items-center gap-2">
            <Sprout className="h-3.5 w-3.5 shrink-0 text-krishi-ink/35" />
            {primaryCrop}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-krishi-mist/80 pt-3 dark:border-krishi-dark-border">
          <div className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            <span className="font-mono">
              {formatNumber(farm.landSize, lang)} {formatFarmLandUnit(farm.landUnit, t)}
            </span>
            <span className="mx-1.5">·</span>
            <span>{formatRelativeTime(farm.lastActivityAt, lang)}</span>
          </div>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="h-8 gap-1 px-2 text-krishi-canopy dark:text-krishi-sprout"
          >
            <Link href={`/admin/farms/${farm.id}`}>
              {t("admin.viewDetails")}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
