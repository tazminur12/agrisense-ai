"use client";

import type { RegionMapPin } from "@/components/officer/officer-data";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

const STATUS_COLOR: Record<RegionMapPin["healthStatus"], string> = {
  healthy: "fill-krishi-leaf",
  at_risk: "fill-krishi-sun",
  critical: "fill-krishi-danger",
};

interface RegionMiniMapProps {
  pins: RegionMapPin[];
}

export function RegionMiniMap({ pins }: RegionMiniMapProps) {
  const { t, lang } = useLanguage();

  const minLat = Math.min(...pins.map((p) => p.lat)) - 0.02;
  const maxLat = Math.max(...pins.map((p) => p.lat)) + 0.02;
  const minLng = Math.min(...pins.map((p) => p.lng)) - 0.02;
  const maxLng = Math.max(...pins.map((p) => p.lng)) + 0.02;

  function toX(lng: number) {
    return ((lng - minLng) / (maxLng - minLng)) * 280 + 20;
  }
  function toY(lat: number) {
    return ((maxLat - lat) / (maxLat - minLat)) * 160 + 20;
  }

  return (
    <div>
      <svg
        viewBox="0 0 320 200"
        className="h-auto w-full rounded-xl bg-linear-to-br from-krishi-mist/40 to-krishi-leaf/5 dark:from-krishi-dark-border/30 dark:to-krishi-leaf/5"
        aria-label={t("officer.regionMapTitle")}
      >
        <rect x="10" y="10" width="300" height="180" rx="8" fill="var(--krishi-mist)" opacity="0.25" />
        <path
          d="M20 160 Q80 140 160 150 T300 130"
          stroke="var(--krishi-leaf)"
          strokeWidth="1.5"
          fill="none"
          opacity="0.3"
        />
        {pins.map((pin) => (
          <g key={pin.id}>
            <circle
              cx={toX(pin.lng)}
              cy={toY(pin.lat)}
              r="8"
              className={cn(STATUS_COLOR[pin.healthStatus], "opacity-90")}
            />
            <circle
              cx={toX(pin.lng)}
              cy={toY(pin.lat)}
              r="12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-krishi-ink/20"
            />
          </g>
        ))}
      </svg>
      <div className="mt-3 flex flex-wrap gap-4 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-krishi-leaf" />
          {t("officer.healthHealthy")}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-krishi-sun" />
          {t("officer.healthAtRisk")}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-krishi-danger" />
          {t("officer.healthCritical")}
        </span>
      </div>
      <ul className="mt-2 space-y-1 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
        {pins.slice(0, 3).map((pin) => (
          <li key={pin.id}>
            {lang === "bn" ? pin.farmNameBn : pin.farmNameEn}
          </li>
        ))}
      </ul>
    </div>
  );
}
