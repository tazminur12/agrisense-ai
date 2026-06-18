"use client";

import { Droplets, Thermometer, Wind } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";
import type { CurrentWeather } from "@/components/weather/weather-data";
import {
  formatWindSpeed,
  getConditionLabel,
  getHeroGradient,
  getPrimaryCondition,
  getWeatherIcon,
} from "@/components/weather/weather-utils";
import { cn } from "@/lib/utils";

interface CurrentWeatherHeroProps {
  current: CurrentWeather | null;
  isLoading?: boolean;
}

export function CurrentWeatherHero({ current, isLoading }: CurrentWeatherHeroProps) {
  const { lang, t } = useLanguage();

  if (isLoading || !current) {
    return (
      <Card className="overflow-hidden">
        <CardContent className="p-6 md:p-8">
          <Skeleton className="h-48 w-full rounded-xl" />
        </CardContent>
      </Card>
    );
  }

  const main = getPrimaryCondition(current.weather);
  const Icon = getWeatherIcon(main);
  const gradient = getHeroGradient(main);
  const conditionLabel = getConditionLabel(main, lang);

  return (
    <Card className="overflow-hidden border-0 shadow-md">
      <CardContent
        className={cn(
          "bg-gradient-to-br p-6 md:p-8",
          gradient
        )}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-krishi-ink/70 dark:text-krishi-dark-text/70">
              {t("weather.currentConditions")}
            </p>
            <div className="mt-2 flex items-start gap-4">
              <span className="font-mono text-6xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-7xl">
                {formatNumber(Math.round(current.temp), lang)}
                <span className="text-3xl md:text-4xl">{t("dashboard.celsius")}</span>
              </span>
              <Icon
                className="mt-2 h-14 w-14 text-krishi-canopy dark:text-krishi-sprout md:h-16 md:w-16"
                aria-hidden
              />
            </div>
            <p className="mt-1 text-lg font-medium text-krishi-ink dark:text-krishi-dark-text">
              {conditionLabel}
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl border border-white/40 bg-white/50 p-4 backdrop-blur-sm dark:border-krishi-dark-border/50 dark:bg-krishi-dark-bg/40">
          <StatItem
            icon={Droplets}
            label={t("weather.humidity")}
            value={`${formatNumber(current.humidity, lang)}%`}
          />
          <StatItem
            icon={Wind}
            label={t("weather.windSpeed")}
            value={formatWindSpeed(current.wind_speed, lang)}
          />
          <StatItem
            icon={Thermometer}
            label={t("weather.feelsLike")}
            value={`${formatNumber(Math.round(current.feels_like), lang)}${t("dashboard.celsius")}`}
          />
        </div>
      </CardContent>
    </Card>
  );
}

function StatItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="text-center sm:text-left">
      <div className="flex items-center justify-center gap-1.5 sm:justify-start">
        <Icon className="h-4 w-4 text-krishi-leaf" aria-hidden />
        <span className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {label}
        </span>
      </div>
      <p className="mt-1 font-mono text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
        {value}
      </p>
    </div>
  );
}
