"use client";

import { Droplets } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";
import type { IrrigationSuggestion } from "@/components/weather/weather-data";
import { cn } from "@/lib/utils";

interface IrrigationSuggestionCardProps {
  irrigation: IrrigationSuggestion | null;
  isLoading?: boolean;
}

export function IrrigationSuggestionCard({
  irrigation,
  isLoading,
}: IrrigationSuggestionCardProps) {
  const { lang, t } = useLanguage();

  if (isLoading || !irrigation) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-2 w-full" />
        </CardContent>
      </Card>
    );
  }

  const message = lang === "bn" ? irrigation.messageBn : irrigation.messageEn;
  const moistureLabel = t("weather.soilMoisture");

  return (
    <Card
      className={cn(
        irrigation.needed
          ? "border-krishi-sun/40"
          : "border-krishi-sprout/40"
      )}
    >
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base md:text-lg">
          <Droplets className="h-5 w-5 text-krishi-leaf" aria-hidden />
          {t("weather.irrigationTitle")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
          {message}
        </p>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {moistureLabel}
            </span>
            <span className="font-mono font-semibold text-krishi-canopy dark:text-krishi-sprout">
              {formatNumber(irrigation.moistureLevel, lang)}%
            </span>
          </div>
          <Progress
            value={irrigation.moistureLevel}
            className={cn(
              "h-3",
              irrigation.moistureLevel > 60
                ? "[&>div]:bg-krishi-sprout"
                : irrigation.moistureLevel > 35
                  ? "[&>div]:bg-krishi-sun"
                  : "[&>div]:bg-krishi-danger"
            )}
            aria-label={moistureLabel}
          />
          <div className="flex justify-between text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            <span>{t("weather.moistureLow")}</span>
            <span>{t("weather.moistureHigh")}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
