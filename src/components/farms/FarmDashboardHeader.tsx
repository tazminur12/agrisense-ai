"use client";

import Image from "next/image";
import { MapPin, Sprout, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Farm } from "@/components/farms/farms-data";
import { formatLandSize, SOIL_TYPE_KEYS } from "@/components/farms/farm-utils";
import { useLanguage } from "@/hooks/useLanguage";

interface FarmDashboardHeaderProps {
  farm: Farm;
  onEdit?: () => void;
}

export function FarmDashboardHeader({ farm, onEdit }: FarmDashboardHeaderProps) {
  const { lang, t } = useLanguage();
  const cropName = lang === "bn" ? farm.currentCropBn : farm.currentCropEn;

  return (
    <div className="relative overflow-hidden rounded-xl border border-krishi-mist dark:border-krishi-dark-border">
      <div className="relative h-36 sm:h-44 md:h-48">
        <Image
          src={farm.thumbnailUrl}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 900px"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-krishi-canopy/90 via-krishi-canopy/70 to-krishi-canopy/30 dark:from-krishi-dark-bg/95 dark:via-krishi-dark-bg/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-krishi-sun/20 via-transparent to-transparent" />

        <div className="relative flex h-full flex-col justify-end p-4 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wider text-white/70">
                {t("farms.farmDashboard")}
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {farm.name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/85">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  {farm.location}
                </span>
                <span className="hidden text-white/40 sm:inline">·</span>
                <span className="font-mono">
                  {formatLandSize(farm.landSize, farm.landUnit, lang, t)}
                </span>
                <span className="hidden text-white/40 sm:inline">·</span>
                <span className="hidden sm:inline">
                  {t(SOIL_TYPE_KEYS[farm.soilType])}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge className="gap-1 border-white/20 bg-white/15 text-white backdrop-blur-sm hover:bg-white/20">
                <Sprout className="h-3 w-3" aria-hidden />
                {cropName}
              </Badge>
              {onEdit && (
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  className="bg-white/90 text-krishi-canopy hover:bg-white dark:bg-krishi-dark-surface dark:text-krishi-sprout"
                  onClick={onEdit}
                >
                  <Pencil className="h-4 w-4" />
                  {t("farms.editFarm")}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
