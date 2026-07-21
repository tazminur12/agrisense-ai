"use client";

import Link from "next/link";
import { ArrowRight, CloudRain, Droplets, Thermometer, Wind } from "lucide-react";
import { mockOfficerProfile, officerRegionWeather } from "@/components/officer/officer-data";
import {
  getConditionLabel,
  getWeatherIcon,
} from "@/components/weather/weather-utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function OfficerWeatherInsight() {
  const { t, lang } = useLanguage();
  const weather = officerRegionWeather;
  const regionName = lang === "bn" ? mockOfficerProfile.regionBn : mockOfficerProfile.regionEn;
  const Icon = getWeatherIcon(weather.conditionMain);
  const conditionLabel = getConditionLabel(weather.conditionMain, lang);
  const alertText = lang === "bn" ? weather.alertBn : weather.alertEn;
  const agriNote = lang === "bn" ? weather.agriNoteBn : weather.agriNoteEn;
  const rainPct = Math.round(weather.rainPopNext24 * 100);

  return (
    <section className="overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="border-b border-krishi-mist/80 bg-linear-to-r from-slate-100/80 via-krishi-rice/60 to-krishi-sprout/10 px-4 py-4 dark:border-krishi-dark-border dark:from-krishi-dark-bg/50 dark:via-krishi-dark-surface dark:to-krishi-leaf/5 sm:px-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
              {t("officer.overviewWeatherTitle")}
            </h2>
            <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
              {t("officer.overviewWeatherSub").replace("{region}", regionName)}
            </p>
          </div>
          {weather.alertActive ? (
            <Badge variant="warning" className="gap-1">
              <CloudRain className="h-3 w-3" />
              {t("officer.overviewWeatherAlertBadge")}
            </Badge>
          ) : null}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-krishi-mist/60 dark:bg-krishi-dark-border/60">
              <Icon className="h-8 w-8 text-krishi-canopy dark:text-krishi-sprout" />
            </div>
            <div>
              <p className="font-data text-3xl font-bold text-krishi-ink dark:text-krishi-dark-text">
                {formatNumber(weather.tempC, lang)}°
              </p>
              <p className="text-sm font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                {conditionLabel}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <MetricTile
              icon={Droplets}
              label={t("officer.overviewWeatherHumidity")}
              value={`${formatNumber(weather.humidity, lang)}%`}
            />
            <MetricTile
              icon={Wind}
              label={t("officer.overviewWeatherWind")}
              value={`${formatNumber(weather.windKph, lang)} km/h`}
            />
            <MetricTile
              icon={CloudRain}
              label={t("officer.overviewWeatherRainChance")}
              value={`${formatNumber(rainPct, lang)}%`}
              highlight={rainPct >= 60}
            />
          </div>
        </div>

        {weather.alertActive ? (
          <div
            className={cn(
              "mt-5 rounded-xl border px-4 py-3.5",
              "border-krishi-sun/35 bg-krishi-sun/10 dark:border-krishi-sun/25 dark:bg-krishi-sun/5"
            )}
          >
            <p className="flex items-start gap-2 text-sm font-semibold leading-relaxed text-krishi-soil dark:text-krishi-sun">
              <Thermometer className="mt-0.5 h-4 w-4 shrink-0" />
              {alertText}
            </p>
            <p className="mt-2 pl-6 text-xs leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
              {agriNote}
            </p>
          </div>
        ) : null}

        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm" className="h-10 gap-1.5" asChild>
            <Link href="/weather">
              {t("officer.overviewWeatherViewFull")}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function MetricTile({
  icon: Icon,
  label,
  value,
  highlight,
}: {
  icon: typeof Droplets;
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border px-3 py-2.5",
        highlight
          ? "border-krishi-sun/30 bg-krishi-sun/10 dark:border-krishi-sun/20 dark:bg-krishi-sun/5"
          : "border-krishi-mist/80 bg-krishi-rice/30 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/30"
      )}
    >
      <Icon className="h-3.5 w-3.5 text-krishi-soil dark:text-krishi-sun" />
      <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
        {label}
      </p>
      <p className="font-data text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
        {value}
      </p>
    </div>
  );
}
