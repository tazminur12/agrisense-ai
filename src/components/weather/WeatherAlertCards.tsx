"use client";

import { AlertTriangle, CloudRain, Waves } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";
import type { WeatherAlert } from "@/components/weather/weather-data";
import { cn } from "@/lib/utils";

interface WeatherAlertCardsProps {
  alerts: WeatherAlert[];
}

const ALERT_META: Record<
  WeatherAlert["type"],
  { icon: typeof CloudRain; titleKey: TranslationKey }
> = {
  rain: {
    icon: CloudRain,
    titleKey: "weather.rainAlert",
  },
  flood: {
    icon: Waves,
    titleKey: "weather.floodAlert",
  },
};

export function WeatherAlertCards({ alerts }: WeatherAlertCardsProps) {
  const { lang, t } = useLanguage();
  const activeAlerts = alerts.filter((a) => a.active);

  if (activeAlerts.length === 0) return null;

  return (
    <section aria-labelledby="alerts-heading" className="space-y-3">
      <h2
        id="alerts-heading"
        className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text"
      >
        {t("weather.alertsTitle")}
      </h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {activeAlerts.map((alert) => {
          const meta = ALERT_META[alert.type];
          const Icon = meta.icon;
          const isWarning = alert.severity === "warning";
          const message = lang === "bn" ? alert.messageBn : alert.messageEn;

          return (
            <Card
              key={alert.type}
              role="alert"
              className={cn(
                "border",
                isWarning
                  ? "border-krishi-danger/40 bg-krishi-danger/10"
                  : "border-krishi-sun/50 bg-krishi-sun/15"
              )}
            >
              <CardContent className="flex items-start gap-3 p-4">
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                    isWarning ? "bg-krishi-danger/20" : "bg-krishi-sun/30"
                  )}
                >
                  {isWarning ? (
                    <AlertTriangle
                      className="h-5 w-5 text-krishi-danger"
                      aria-hidden
                    />
                  ) : (
                    <Icon
                      className="h-5 w-5 text-krishi-soil dark:text-krishi-sun"
                      aria-hidden
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                    {t(meta.titleKey)}
                    <span
                      className={cn(
                        "ml-2 inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                        isWarning
                          ? "bg-krishi-danger/20 text-krishi-danger"
                          : "bg-krishi-sun/30 text-krishi-soil dark:text-krishi-sun"
                      )}
                    >
                      {isWarning ? t("weather.severityWarning") : t("weather.severityWatch")}
                    </span>
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                    {message}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
