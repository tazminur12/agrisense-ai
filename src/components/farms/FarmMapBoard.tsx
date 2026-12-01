"use client";

import Link from "next/link";
import { CloudSun, MapPin, Phone, Shield, Building2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Farm } from "@/components/farms/farms-data";
import {
  BD_DISTRICTS,
  projectBdToSvg,
  type FarmGeoPin,
} from "@/lib/geo/bangladesh-areas";
import { farmsToGeoPins, resolveFarmGeo } from "@/lib/geo/farm-geo";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface FarmMapBoardProps {
  farms: Farm[];
  selectedId?: string | null;
  onSelect?: (farmId: string) => void;
  /** Compact embedding (e.g. farm overview). */
  compact?: boolean;
  className?: string;
}

export function FarmMapBoard({
  farms,
  selectedId,
  onSelect,
  compact = false,
  className,
}: FarmMapBoardProps) {
  const { lang, t } = useLanguage();
  const pins = farmsToGeoPins(farms);
  const activeId = selectedId ?? pins[0]?.id ?? null;
  const activePin = pins.find((p) => p.id === activeId) ?? null;
  const activeFarm = farms.find((f) => f.id === activeId) ?? null;
  const geo = activeFarm ? resolveFarmGeo(activeFarm) : null;

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className={cn("pb-3", compact && "px-4 pt-4")}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2 text-base md:text-lg">
              <MapPin className="h-4 w-4 text-krishi-leaf" aria-hidden />
              {t("farms.mapTitle")}
            </CardTitle>
            <CardDescription className="mt-1">
              {t("farms.mapDesc")}
            </CardDescription>
          </div>
          {pins.length > 0 && (
            <Badge variant="secondary" className="font-mono tabular-nums">
              {pins.length} {t("farms.mapPinCount")}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className={cn("space-y-4", compact && "px-4 pb-4")}>
        {pins.length === 0 ? (
          <p className="rounded-xl border border-dashed border-krishi-mist px-4 py-8 text-center text-sm text-krishi-ink/60 dark:border-krishi-dark-border dark:text-krishi-dark-text/60">
            {t("farms.mapEmpty")}
          </p>
        ) : (
          <div
            className={cn(
              "grid gap-4",
              !compact && "lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
            )}
          >
            <div className="relative overflow-hidden rounded-xl border border-krishi-mist bg-linear-to-br from-krishi-mist/50 via-krishi-rice to-krishi-sprout/20 dark:border-krishi-dark-border dark:from-krishi-dark-surface dark:via-krishi-dark-bg dark:to-krishi-leaf/10">
              <svg
                viewBox="0 0 100 100"
                className={cn(
                  "h-auto w-full",
                  compact ? "max-h-52" : "max-h-80 min-h-[220px]"
                )}
                role="img"
                aria-label={t("farms.mapTitle")}
              >
                <defs>
                  <radialGradient id="farm-map-sun" cx="78%" cy="18%" r="35%">
                    <stop offset="0%" stopColor="#F4B942" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#F4B942" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="100" height="100" fill="url(#farm-map-sun)" />
                {/* Soft Bangladesh outline hint */}
                <path
                  d="M28 18 C34 12, 48 10, 58 16 C68 22, 74 28, 78 40 C82 54, 80 68, 72 78 C62 90, 48 92, 36 86 C24 80, 18 66, 16 50 C14 34, 20 24, 28 18 Z"
                  fill="var(--krishi-leaf)"
                  fillOpacity="0.12"
                  stroke="var(--krishi-canopy)"
                  strokeOpacity="0.35"
                  strokeWidth="0.6"
                />
                {/* District reference dots (subtle) */}
                {BD_DISTRICTS.map((d) => {
                  const { x, y } = projectBdToSvg(d.lat, d.lng);
                  return (
                    <circle
                      key={d.code}
                      cx={x}
                      cy={y}
                      r="0.55"
                      className="fill-krishi-ink/15 dark:fill-krishi-dark-text/20"
                    />
                  );
                })}
                {pins.map((pin) => (
                  <FarmPinMarker
                    key={pin.id}
                    pin={pin}
                    active={pin.id === activeId}
                    onSelect={onSelect}
                  />
                ))}
              </svg>
            </div>

            {activePin && geo && (
              <div className="space-y-3 rounded-xl border border-krishi-mist bg-krishi-rice/60 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/60">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-krishi-ink/50 dark:text-krishi-dark-text/50">
                    {t("farms.mapSelected")}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
                    {activePin.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
                    {activePin.location}
                  </p>
                </div>

                <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <div className="rounded-lg bg-white/70 p-3 dark:bg-krishi-dark-bg/50">
                    <dt className="flex items-center gap-1.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                      <CloudSun className="h-3.5 w-3.5 text-krishi-sun" aria-hidden />
                      {t("farms.mapLocalWeather")}
                    </dt>
                    <dd className="mt-1 text-sm font-medium">
                      {lang === "bn" ? activePin.districtBn : activePin.districtEn}
                    </dd>
                    <dd className="font-mono text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                      {activePin.lat.toFixed(2)}°N, {activePin.lng.toFixed(2)}°E
                    </dd>
                  </div>
                  <div className="rounded-lg bg-white/70 p-3 dark:bg-krishi-dark-bg/50">
                    <dt className="flex items-center gap-1.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                      <Building2 className="h-3.5 w-3.5 text-krishi-soil" aria-hidden />
                      {t("farms.mapOfficerArea")}
                    </dt>
                    <dd className="mt-1 text-sm font-medium">
                      {lang === "bn"
                        ? geo.officer.coverageBn
                        : geo.officer.coverageEn}
                    </dd>
                  </div>
                </dl>

                <div className="flex items-start gap-2 rounded-lg border border-krishi-mist/80 px-3 py-2.5 text-sm dark:border-krishi-dark-border">
                  <Shield className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf" aria-hidden />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">
                      {lang === "bn"
                        ? geo.district.officerOfficeBn
                        : geo.district.officerOfficeEn}
                    </p>
                    <a
                      href={`tel:${geo.district.officerPhone}`}
                      className="mt-0.5 inline-flex min-h-[44px] items-center gap-1.5 text-krishi-leaf underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden />
                      {geo.district.officerPhone}
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <Button asChild size="sm">
                    <Link href={`/weather?farmId=${activePin.id}`}>
                      <CloudSun className="h-4 w-4" aria-hidden />
                      {t("farms.mapOpenWeather")}
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/farms/${activePin.id}`}>
                      {t("farms.manageFarm")}
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {!compact && pins.length > 1 && (
          <ul className="flex flex-wrap gap-2" aria-label={t("farms.mapTitle")}>
            {pins.map((pin) => (
              <li key={pin.id}>
                <button
                  type="button"
                  onClick={() => onSelect?.(pin.id)}
                  className={cn(
                    "inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:focus-visible:ring-offset-krishi-dark-bg",
                    pin.id === activeId
                      ? "border-krishi-leaf bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
                      : "border-krishi-mist hover:border-krishi-leaf/60 dark:border-krishi-dark-border"
                  )}
                >
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      pin.alertCount > 0 ? "bg-krishi-sun" : "bg-krishi-leaf"
                    )}
                    aria-hidden
                  />
                  {pin.name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function FarmPinMarker({
  pin,
  active,
  onSelect,
}: {
  pin: FarmGeoPin;
  active: boolean;
  onSelect?: (farmId: string) => void;
}) {
  const { x, y } = projectBdToSvg(pin.lat, pin.lng);
  const hasAlert = pin.alertCount > 0;

  return (
    <g
      className="cursor-pointer"
      onClick={() => onSelect?.(pin.id)}
      role="button"
      tabIndex={0}
      aria-label={pin.name}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.(pin.id);
        }
      }}
    >
      {active && (
        <circle
          cx={x}
          cy={y}
          r="4.2"
          className="fill-none stroke-krishi-sun"
          strokeWidth="0.7"
          opacity="0.9"
        >
          <animate
            attributeName="r"
            values="3.2;5;3.2"
            dur="2.4s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0.9;0.25;0.9"
            dur="2.4s"
            repeatCount="indefinite"
          />
        </circle>
      )}
      <circle
        cx={x}
        cy={y}
        r={active ? 2.6 : 2}
        className={cn(
          hasAlert ? "fill-krishi-sun" : "fill-krishi-canopy",
          active && "stroke-white stroke-[0.5]"
        )}
      />
      <path
        d={`M${x} ${y - 5.5} L${x + 1.6} ${y - 2.8} L${x - 1.6} ${y - 2.8} Z`}
        className={hasAlert ? "fill-krishi-sun" : "fill-krishi-canopy"}
      />
    </g>
  );
}
