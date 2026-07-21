"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight, Activity, TrendingDown, TrendingUp } from "lucide-react";
import {
  getOfficerMiniTrendData,
  getOfficerTrendSummary,
  officerOverviewStats,
} from "@/components/officer/officer-data";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

const CHART_GRID = "var(--krishi-mist)";
const CHART_AXIS = "var(--krishi-ink)";

export function OfficerMiniTrendChart() {
  const { t, lang } = useLanguage();

  const chartData = useMemo(() => getOfficerMiniTrendData(14), []);
  const summary = useMemo(() => getOfficerTrendSummary(14), []);
  const topDisease =
    lang === "bn" ? officerOverviewStats.topDiseaseBn : officerOverviewStats.topDiseaseEn;

  const trendLabel =
    summary.direction === "up"
      ? t("officer.overviewTrendRising")
      : summary.direction === "down"
        ? t("officer.overviewTrendDeclining")
        : t("officer.overviewTrendStable");

  const TrendIcon =
    summary.direction === "up"
      ? TrendingUp
      : summary.direction === "down"
        ? TrendingDown
        : Activity;

  return (
    <section className="flex h-full flex-col overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-soil/5 via-krishi-rice/50 to-krishi-sun/5 px-4 py-4 dark:border-krishi-dark-border dark:from-krishi-soil/10 dark:via-krishi-dark-surface dark:to-krishi-sun/5 sm:px-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
              {t("officer.overviewTrendTitle")}
            </h2>
            <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
              {t("officer.overviewTrendSub")}
            </p>
          </div>
          <div
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold",
              summary.direction === "up"
                ? "border-krishi-danger/30 bg-krishi-danger/10 text-krishi-danger"
                : summary.direction === "down"
                  ? "border-krishi-sprout/40 bg-krishi-sprout/15 text-krishi-canopy dark:text-krishi-sprout"
                  : "border-krishi-mist bg-krishi-rice/50 text-krishi-ink/60 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40 dark:text-krishi-dark-text/60"
            )}
          >
            <TrendIcon className="h-3.5 w-3.5" />
            {trendLabel}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
              {t("officer.overviewTrendTotal")}
            </p>
            <p className="font-data text-2xl font-bold text-krishi-soil dark:text-krishi-sun">
              {formatNumber(summary.total, lang)}
            </p>
          </div>
          <p className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
            {t("officer.statTrendSub")}:{" "}
            <span className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
              {topDisease}
            </span>
          </p>
        </div>

        <div className="h-[160px] w-full sm:h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="officerMiniTrendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6B4226" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6B4226" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID} vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 10, fill: CHART_AXIS, opacity: 0.45 }}
                axisLine={false}
                tickLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fontSize: 10, fill: CHART_AXIS, opacity: 0.45 }}
                axisLine={false}
                tickLine={false}
                width={28}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid var(--krishi-mist)",
                  fontSize: 12,
                }}
                formatter={(value) => [
                  formatNumber(Number(value ?? 0), lang),
                  t("officer.reportCount"),
                ]}
              />
              <Area
                type="monotone"
                dataKey="reports"
                stroke="#6B4226"
                strokeWidth={2}
                fill="url(#officerMiniTrendFill)"
                dot={false}
                activeDot={{ r: 3, fill: "#F4B942" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm" className="h-10 gap-1.5" asChild>
            <Link href="/officer/reports">
              {t("officer.overviewTrendViewReports")}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
