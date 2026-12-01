"use client";

import Link from "next/link";
import { MapPin, Sprout } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SmartImage } from "@/components/shared/SmartImage";
import { useLanguage } from "@/hooks/useLanguage";
import type { Farm } from "@/components/farms/farms-data";
import { formatLandSize } from "@/components/farms/farm-utils";

interface FarmCardProps {
  farm: Farm;
}

export function FarmCard({ farm }: FarmCardProps) {
  const { lang, t } = useLanguage();
  const cropName = lang === "bn" ? farm.currentCropBn : farm.currentCropEn;

  return (
    <Link
      href={`/farms/${farm.id}`}
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-xl dark:focus-visible:ring-offset-krishi-dark-bg"
    >
      <Card className="h-full overflow-hidden transition-transform group-hover:-translate-y-0.5 group-hover:shadow-md">
        <div className="relative h-36 w-full overflow-hidden">
          <SmartImage
            src={farm.thumbnailUrl}
            kind="farm"
            widthHint={640}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-krishi-ink/50 to-transparent" />
          <Badge
            variant="secondary"
            className="absolute bottom-3 left-3 gap-1 bg-white/90 dark:bg-krishi-dark-surface/90"
          >
            <Sprout className="h-3 w-3" aria-hidden />
            {cropName}
          </Badge>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {farm.name}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span className="line-clamp-1">{farm.location}</span>
          </p>
          <p className="mt-2 font-mono text-sm font-medium text-krishi-canopy dark:text-krishi-sprout">
            {formatLandSize(farm.landSize, farm.landUnit, lang, t)}
          </p>
          <p className="mt-2 text-xs font-medium text-krishi-leaf group-hover:underline">
            {t("farms.manageFarm")} →
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
