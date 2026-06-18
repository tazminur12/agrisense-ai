"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";
import type { DailyForecast } from "@/components/weather/weather-data";
import {
  getDayName,
  getPrimaryCondition,
  getWeatherIcon,
} from "@/components/weather/weather-utils";
import { cn } from "@/lib/utils";

interface ForecastStripProps {
  daily: DailyForecast[];
  isLoading?: boolean;
}

export function ForecastStrip({ daily, isLoading }: ForecastStripProps) {
  const { lang, t } = useLanguage();

  if (isLoading) {
    return (
      <div className="flex gap-3 overflow-x-auto pb-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton key={i} className="h-32 w-24 shrink-0 rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <section aria-labelledby="forecast-heading">
      <h2
        id="forecast-heading"
        className="mb-3 text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text"
      >
        {t("weather.sevenDayForecast")}
      </h2>
      <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-2 snap-x snap-mandatory">
        {daily.slice(0, 7).map((day, index) => {
          const isToday = index === 0;
          const main = getPrimaryCondition(day.weather);
          const Icon = getWeatherIcon(main);
          const dayName = getDayName(day.dt, lang, isToday);

          return (
            <Card
              key={day.dt}
              className={cn(
                "w-24 shrink-0 snap-start transition-transform",
                isToday
                  ? "border-krishi-leaf bg-krishi-leaf/5 shadow-md dark:border-krishi-sprout dark:bg-krishi-leaf/10"
                  : "hover:-translate-y-0.5"
              )}
            >
              <CardContent className="flex flex-col items-center gap-2 p-4">
                <span
                  className={cn(
                    "text-sm font-medium",
                    isToday
                      ? "text-krishi-canopy dark:text-krishi-sprout"
                      : "text-krishi-ink/70 dark:text-krishi-dark-text/70"
                  )}
                >
                  {dayName}
                </span>
                <Icon
                  className={cn(
                    "h-8 w-8",
                    isToday
                      ? "text-krishi-canopy dark:text-krishi-sprout"
                      : "text-krishi-leaf"
                  )}
                  aria-hidden
                />
                <div className="font-mono text-xs">
                  <span className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                    {formatNumber(Math.round(day.temp.max), lang)}°
                  </span>
                  <span className="text-krishi-ink/50 dark:text-krishi-dark-text/50">
                    {" / "}
                    {formatNumber(Math.round(day.temp.min), lang)}°
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
