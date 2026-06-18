"use client";

import {
  Sprout,
  Tractor,
  AlertTriangle,
  CloudSun,
  Sun,
  CloudRain,
  CloudLightning,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";
import type { DashboardStats, WeatherCondition } from "@/components/dashboard/dashboard-data";
import { cn } from "@/lib/utils";

interface StatCardsProps {
  stats: DashboardStats;
  isLoading?: boolean;
}

const weatherIcons: Record<WeatherCondition, React.ComponentType<{ className?: string }>> = {
  sunny: Sun,
  cloudy: CloudSun,
  rainy: CloudRain,
  stormy: CloudLightning,
};

function StatCardSkeleton() {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 space-y-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="h-10 w-10 rounded-xl" />
        </div>
      </CardContent>
    </Card>
  );
}

export function StatCards({ stats, isLoading }: StatCardsProps) {
  const { lang, t } = useLanguage();

  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  const WeatherIcon = weatherIcons[stats.todayWeather.condition];
  const hasDiseaseAlerts = stats.diseaseAlertsThisWeek > 0;

  const cards = [
    {
      label: t("dashboard.totalFarms"),
      value: formatNumber(stats.totalFarms, lang),
      sub: null,
      icon: Tractor,
      accent: "text-krishi-canopy dark:text-krishi-sprout",
      bg: "bg-krishi-canopy/10 dark:bg-krishi-leaf/15",
      alert: false,
    },
    {
      label: t("dashboard.activeCrops"),
      value: formatNumber(stats.activeCrops, lang),
      sub: null,
      icon: Sprout,
      accent: "text-krishi-leaf dark:text-krishi-sprout",
      bg: "bg-krishi-leaf/10 dark:bg-krishi-leaf/15",
      alert: false,
    },
    {
      label: t("dashboard.diseaseAlerts"),
      value: formatNumber(stats.diseaseAlertsThisWeek, lang),
      sub: t("dashboard.diseaseAlertsPeriod"),
      icon: AlertTriangle,
      accent: hasDiseaseAlerts
        ? "text-krishi-danger"
        : "text-krishi-canopy dark:text-krishi-sprout",
      bg: hasDiseaseAlerts
        ? "bg-krishi-danger/10"
        : "bg-krishi-canopy/10 dark:bg-krishi-leaf/15",
      alert: hasDiseaseAlerts,
    },
    {
      label: t("dashboard.todaysWeather"),
      value: `${formatNumber(stats.todayWeather.temperatureC, lang)}${t("dashboard.celsius")}`,
      sub: null,
      icon: WeatherIcon,
      accent: "text-krishi-sun",
      bg: "bg-krishi-sun/15",
      alert: false,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card
            key={card.label}
            className={cn(
              "transition-transform hover:-translate-y-0.5 hover:shadow-md",
              card.alert && "border-krishi-danger/30"
            )}
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
                    {card.label}
                  </p>
                  <p
                    className={cn(
                      "mt-1 font-mono text-2xl font-semibold",
                      card.alert ? "text-krishi-danger" : "text-krishi-ink dark:text-krishi-dark-text"
                    )}
                  >
                    {card.value}
                  </p>
                  {card.sub && (
                    <p className="mt-0.5 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                      {card.sub}
                    </p>
                  )}
                </div>
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                    card.bg
                  )}
                >
                  <Icon className={cn("h-5 w-5", card.accent)} aria-hidden />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
