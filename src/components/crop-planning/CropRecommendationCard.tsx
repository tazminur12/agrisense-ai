"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { CropDetailBreakdown } from "@/components/crop-planning/CropDetailBreakdown";
import { RoiIndicator } from "@/components/crop-planning/RoiIndicator";
import type { CropRecommendation } from "@/components/crop-planning/crop-planning-data";
import { formatCurrency } from "@/components/farms/farm-utils";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber, formatPercent } from "@/lib/format-date";
import { cn } from "@/lib/utils";

interface CropRecommendationCardProps {
  crop: CropRecommendation;
  isBestMatch?: boolean;
  isSelected?: boolean;
  isExpanded?: boolean;
  onSelect?: () => void;
  onToggleExpand?: () => void;
}

export function CropRecommendationCard({
  crop,
  isBestMatch,
  isSelected,
  isExpanded,
  onSelect,
  onToggleExpand,
}: CropRecommendationCardProps) {
  const { lang, t } = useLanguage();
  const cropLabel = lang === "bn" ? crop.cropName.bn : crop.cropName.en;
  const yieldUnit = lang === "bn" ? crop.expectedYield.unit.bn : crop.expectedYield.unit.en;

  return (
    <Card
      className={cn(
        "transition-shadow hover:shadow-md",
        isSelected && "ring-2 ring-krishi-leaf",
        isBestMatch && "border-krishi-sprout/50"
      )}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <button
            type="button"
            onClick={onSelect}
            className="flex min-w-0 flex-1 items-start gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-lg"
          >
            <span className="text-2xl" aria-hidden>
              {crop.icon}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {cropLabel}
                </h3>
                {isBestMatch && (
                  <Badge variant="success">{t("cropPlanning.bestMatch")}</Badge>
                )}
              </div>
              <Badge variant="secondary" className="mt-1.5">
                {formatPercent(crop.matchScore, lang)} {t("cropPlanning.suitable")}
              </Badge>
            </div>
          </button>
          <RoiIndicator roi={crop.roi} lang={lang} size="md" />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-krishi-mist/40 p-3 dark:bg-krishi-dark-border/40">
            <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("cropPlanning.estimatedCost")}
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
              {formatCurrency(crop.estimatedCost, lang)}
            </p>
          </div>
          <div className="rounded-xl bg-krishi-mist/40 p-3 dark:bg-krishi-dark-border/40">
            <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("cropPlanning.expectedYield")}
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
              {formatNumber(crop.expectedYield.value, lang)}{" "}
              <span className="text-xs font-normal">{yieldUnit}</span>
            </p>
          </div>
          <div className="col-span-2 rounded-xl bg-krishi-sprout/15 p-3 sm:col-span-1 dark:bg-krishi-sprout/10">
            <p className="text-xs text-krishi-canopy/70 dark:text-krishi-sprout/70">
              {t("cropPlanning.estimatedProfit")}
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-krishi-sprout">
              {formatCurrency(crop.estimatedProfit, lang)}
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={onToggleExpand}
          aria-expanded={isExpanded}
        >
          {isExpanded ? (
            <>
              <ChevronUp className="h-4 w-4" aria-hidden />
              {t("cropPlanning.hideDetails")}
            </>
          ) : (
            <>
              <ChevronDown className="h-4 w-4" aria-hidden />
              {t("cropPlanning.viewDetails")}
            </>
          )}
        </Button>

        {isExpanded && <CropDetailBreakdown crop={crop} />}
      </CardContent>
    </Card>
  );
}
