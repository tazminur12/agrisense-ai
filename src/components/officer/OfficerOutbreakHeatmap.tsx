"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Minus,
  Radio,
  RefreshCw,
} from "lucide-react";
import { getOutbreakIntensityLevel } from "@/components/officer/officer-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  buildOutbreakLiveSnapshot,
  getOutbreakFillClass,
  type DistrictOutbreakCell,
  type OutbreakLiveSnapshot,
  type OutbreakWindowDays,
} from "@/lib/officer/outbreak-live";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

const INTENSITY_CLASS = {
  none: "bg-krishi-mist/40 dark:bg-krishi-dark-border/40",
  low: "bg-krishi-sprout/50 text-krishi-canopy dark:bg-krishi-sprout/20 dark:text-krishi-sprout",
  medium: "bg-krishi-sun/45 text-krishi-soil dark:bg-krishi-sun/20 dark:text-krishi-sun",
  high: "bg-krishi-danger/75 font-bold text-white dark:bg-krishi-danger/60",
};

interface OfficerOutbreakHeatmapProps {
  compact?: boolean;
}

export function OfficerOutbreakHeatmap({
  compact = false,
}: OfficerOutbreakHeatmapProps) {
  const { t, lang } = useLanguage();
  const [windowDays, setWindowDays] = useState<OutbreakWindowDays>(30);
  const [diseaseKey, setDiseaseKey] = useState<string>("all");
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(
    "kushtia"
  );
  const [snapshot, setSnapshot] = useState<OutbreakLiveSnapshot>(() =>
    buildOutbreakLiveSnapshot({ windowDays: 30, diseaseKey: "all" })
  );
  const [loading, setLoading] = useState(false);
  const [live, setLive] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/officer/outbreak?window=${windowDays}&disease=${encodeURIComponent(diseaseKey)}`,
        { cache: "no-store" }
      );
      if (!res.ok) throw new Error("outbreak_fetch_failed");
      const data = (await res.json()) as OutbreakLiveSnapshot & {
        live?: boolean;
      };
      setSnapshot(data);
      setLive(Boolean(data.live));
      setSelectedDistrict((prev) => {
        if (prev && data.districts.some((d) => d.districtCode === prev)) {
          return prev;
        }
        return data.districts[0]?.districtCode ?? null;
      });
    } catch {
      const fallback = buildOutbreakLiveSnapshot({ windowDays, diseaseKey });
      setSnapshot(fallback);
      setLive(false);
    } finally {
      setLoading(false);
    }
  }, [diseaseKey, windowDays]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    const id = window.setInterval(() => {
      void load();
    }, 60_000);
    return () => window.clearInterval(id);
  }, [load]);

  const selected = useMemo(
    () =>
      snapshot.districts.find((d) => d.districtCode === selectedDistrict) ??
      snapshot.districts[0] ??
      null,
    [selectedDistrict, snapshot.districts]
  );

  const peakDistrict = snapshot.districts.find(
    (d) => d.districtCode === snapshot.totals.peakDistrictCode
  );

  const diseaseLabel = (key: string) => {
    const found = snapshot.diseases.find((d) => d.key === key);
    if (!found) return key;
    return lang === "bn" ? found.diseaseBn : found.diseaseEn;
  };

  return (
    <section
      className={cn(
        "overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        !compact && "lg:col-span-2"
      )}
    >
      <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-danger/5 via-krishi-rice/50 to-krishi-soil/5 px-4 py-4 dark:border-krishi-dark-border dark:from-krishi-danger/10 dark:via-krishi-dark-surface dark:to-krishi-soil/10 sm:px-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text sm:text-base">
                {t("officer.overviewHeatmapTitle")}
              </h2>
              <Badge
                variant="secondary"
                className="gap-1 border-0 bg-krishi-danger/15 text-krishi-danger"
              >
                <Radio
                  className={cn("h-3 w-3", live && "animate-pulse")}
                  aria-hidden
                />
                {live ? t("officer.outbreakLive") : t("officer.outbreakCached")}
              </Badge>
            </div>
            <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
              {t("officer.overviewHeatmapSub")}
            </p>
            <p className="mt-1 font-mono text-[11px] text-krishi-ink/45 dark:text-krishi-dark-text/45">
              {t("officer.outbreakUpdated")}:{" "}
              {formatShortDate(snapshot.asOf, lang)}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-10 min-h-10"
              onClick={() => void load()}
              disabled={loading}
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", loading && "animate-spin")}
              />
              {t("officer.outbreakRefresh")}
            </Button>
            <Button asChild size="sm" variant="secondary" className="h-10 min-h-10">
              <Link href="/officer/region">
                {t("officer.overviewQuickRegion")}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-3 border-b border-krishi-mist/80 p-4 dark:border-krishi-dark-border sm:grid-cols-2 sm:px-5 lg:grid-cols-4">
        <div className="space-y-1.5">
          <Label>{t("officer.outbreakWindow")}</Label>
          <Select
            value={String(windowDays)}
            onValueChange={(v) =>
              setWindowDays(Number(v) as OutbreakWindowDays)
            }
          >
            <SelectTrigger className="h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">{t("officer.outbreakWindow7")}</SelectItem>
              <SelectItem value="30">{t("officer.outbreakWindow30")}</SelectItem>
              <SelectItem value="90">{t("officer.outbreakWindow90")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>{t("officer.outbreakDiseaseFilter")}</Label>
          <Select value={diseaseKey} onValueChange={setDiseaseKey}>
            <SelectTrigger className="h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("officer.outbreakAllDiseases")}</SelectItem>
              {snapshot.diseases.map((d) => (
                <SelectItem key={d.key} value={d.key}>
                  {lang === "bn" ? d.diseaseBn : d.diseaseEn}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <StatPill
          label={t("officer.outbreakHighAlert")}
          value={formatNumber(snapshot.totals.highAlertDistricts, lang)}
          alert
        />
        <StatPill
          label={t("officer.outbreakReports")}
          value={formatNumber(snapshot.totals.totalReports, lang)}
        />
      </div>

      <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {t("officer.outbreakDistrictMap")}
            </h3>
            {peakDistrict ? (
              <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("officer.outbreakPeak")}:{" "}
                <span className="font-semibold text-krishi-danger">
                  {lang === "bn" ? peakDistrict.nameBn : peakDistrict.nameEn} (
                  {formatNumber(peakDistrict.intensity, lang)}%)
                </span>
              </p>
            ) : null}
          </div>

          <svg
            viewBox="0 0 400 280"
            className="h-auto w-full rounded-xl border border-krishi-mist/70 bg-linear-to-br from-krishi-mist/30 to-krishi-leaf/5 dark:border-krishi-dark-border dark:from-krishi-dark-border/40 dark:to-krishi-leaf/5"
            role="img"
            aria-label={t("officer.outbreakDistrictMap")}
          >
            <text
              x="16"
              y="22"
              className="fill-krishi-ink/45 text-[11px]"
              style={{ fontSize: 11 }}
            >
              {t("officer.outbreakKhulnaDivision")}
            </text>
            {snapshot.districts.map((district) => (
              <DistrictShape
                key={district.districtCode}
                district={district}
                selected={selected?.districtCode === district.districtCode}
                lang={lang}
                onSelect={setSelectedDistrict}
              />
            ))}
          </svg>

          {selected ? (
            <div className="mt-3 rounded-xl border border-krishi-mist/80 bg-krishi-rice/50 p-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                    {lang === "bn" ? selected.nameBn : selected.nameEn}
                    {selected.isOfficerFocus ? (
                      <Badge className="ml-2 border-0 bg-krishi-canopy/15 text-krishi-canopy">
                        {t("officer.outbreakFocusDistrict")}
                      </Badge>
                    ) : null}
                  </p>
                  <p className="mt-1 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                    {t("officer.outbreakTopDisease")}:{" "}
                    {diseaseLabel(selected.topDiseaseKey)} ·{" "}
                    {formatNumber(selected.reportCount, lang)}{" "}
                    {t("officer.outbreakReportUnit")}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <TrendIcon trend={selected.trend} />
                  <span className="font-mono text-lg font-bold text-krishi-danger">
                    {formatNumber(selected.intensity, lang)}%
                  </span>
                </div>
              </div>
              <Button
                asChild
                variant="link"
                className="mt-1 h-auto px-0 text-krishi-soil dark:text-krishi-sun"
              >
                <Link href={`/officer/region?district=${selected.districtCode}`}>
                  {t("officer.outbreakDrillDown")}
                </Link>
              </Button>
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-2">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {t("officer.overviewHeatmapUnion")} × {t("officer.outbreakDisease")}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[320px] border-collapse text-sm">
              <thead>
                <tr>
                  <th className="pb-3 pr-2 text-left text-[10px] font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
                    {t("officer.overviewHeatmapUnion")}
                  </th>
                  {snapshot.diseases.map((d) => (
                    <th
                      key={d.key}
                      className="px-1 pb-3 text-center text-[10px] font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45"
                    >
                      {lang === "bn" ? d.diseaseBn : d.diseaseEn}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {snapshot.unionRows.map((row) => (
                  <tr
                    key={row.unionValue}
                    className="border-t border-krishi-mist/60 dark:border-krishi-dark-border"
                  >
                    <td className="py-2 pr-2 text-xs font-semibold text-krishi-ink dark:text-krishi-dark-text">
                      {lang === "bn" ? row.unionBn : row.unionEn}
                    </td>
                    {row.intensities.map((value, i) => {
                      const level = getOutbreakIntensityLevel(value);
                      return (
                        <td
                          key={snapshot.diseases[i]?.key ?? i}
                          className="p-1"
                        >
                          <div
                            className={cn(
                              "flex h-10 min-w-[48px] items-center justify-center rounded-lg font-data text-xs transition-colors",
                              INTENSITY_CLASS[level]
                            )}
                            title={`${formatNumber(value, lang)}%`}
                          >
                            {value > 0 ? formatNumber(value, lang) : "—"}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-krishi-mist/80 px-4 py-3 dark:border-krishi-dark-border sm:px-5">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
          <Activity className="h-3 w-3" />
          {t("officer.overviewHeatmapLegend")}
        </span>
        {(
          [
            ["low", "officer.overviewHeatmapLow"],
            ["medium", "officer.overviewHeatmapMedium"],
            ["high", "officer.overviewHeatmapHigh"],
          ] as const
        ).map(([level, key]) => (
          <span
            key={level}
            className="inline-flex items-center gap-1.5 text-[11px] text-krishi-ink/60 dark:text-krishi-dark-text/60"
          >
            <span
              className={cn(
                "h-3 w-6 rounded",
                INTENSITY_CLASS[
                  level === "low" ? "low" : level === "medium" ? "medium" : "high"
                ]
              )}
            />
            {t(key)}
          </span>
        ))}
      </div>
    </section>
  );
}

function StatPill({
  label,
  value,
  alert,
}: {
  label: string;
  value: string;
  alert?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border px-3 py-2",
        alert
          ? "border-krishi-danger/30 bg-krishi-danger/5"
          : "border-krishi-mist/80 bg-krishi-mist/20 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/30"
      )}
    >
      <p className="text-[10px] uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
        {label}
      </p>
      <p
        className={cn(
          "mt-0.5 font-mono text-xl font-bold",
          alert ? "text-krishi-danger" : "text-krishi-canopy dark:text-krishi-sprout"
        )}
      >
        {value}
      </p>
    </div>
  );
}

function TrendIcon({ trend }: { trend: DistrictOutbreakCell["trend"] }) {
  if (trend === "up") {
    return <ArrowUpRight className="h-4 w-4 text-krishi-danger" aria-hidden />;
  }
  if (trend === "down") {
    return <ArrowDownRight className="h-4 w-4 text-krishi-leaf" aria-hidden />;
  }
  return <Minus className="h-4 w-4 text-krishi-ink/40" aria-hidden />;
}

function DistrictShape({
  district,
  selected,
  lang,
  onSelect,
}: {
  district: DistrictOutbreakCell;
  selected: boolean;
  lang: "bn" | "en";
  onSelect: (code: string) => void;
}) {
  const level = getOutbreakIntensityLevel(district.intensity);
  const { x, y, w, h } = district.map;
  const label = lang === "bn" ? district.nameBn : district.nameEn;

  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={`${label}: ${district.intensity}%`}
      className="cursor-pointer outline-none"
      onClick={() => onSelect(district.districtCode)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(district.districtCode);
        }
      }}
    >
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        className={cn(
          getOutbreakFillClass(level),
          "transition-opacity hover:opacity-95",
          selected && "stroke-[3px] stroke-krishi-ink dark:stroke-krishi-sprout"
        )}
        strokeWidth={selected ? 3 : 1.5}
      />
      {district.isOfficerFocus ? (
        <rect
          x={x + 4}
          y={y + 4}
          width={w - 8}
          height={h - 8}
          rx={8}
          fill="none"
          stroke="white"
          strokeDasharray="4 3"
          strokeWidth={1.25}
          opacity={0.85}
        />
      ) : null}
      <text
        x={x + w / 2}
        y={y + h / 2 - 4}
        textAnchor="middle"
        className="pointer-events-none fill-krishi-ink dark:fill-krishi-dark-text"
        style={{ fontSize: 11, fontWeight: 700 }}
      >
        {label}
      </text>
      <text
        x={x + w / 2}
        y={y + h / 2 + 12}
        textAnchor="middle"
        className="pointer-events-none fill-krishi-ink/80 dark:fill-krishi-dark-text/80"
        style={{ fontSize: 10, fontFamily: "ui-monospace, monospace" }}
      >
        {district.intensity}%
      </text>
    </g>
  );
}
