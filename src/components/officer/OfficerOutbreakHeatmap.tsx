"use client";

import Link from "next/link";
import {
  getOutbreakIntensityLevel,
  outbreakHeatmapDiseases,
  outbreakHeatmapRows,
} from "@/components/officer/officer-data";
import { formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

const INTENSITY_CLASS = {
  none: "bg-krishi-mist/40 dark:bg-krishi-dark-border/40",
  low: "bg-krishi-sprout/50 text-krishi-canopy dark:bg-krishi-sprout/20 dark:text-krishi-sprout",
  medium: "bg-krishi-sun/45 text-krishi-soil dark:bg-krishi-sun/20 dark:text-krishi-sun",
  high: "bg-krishi-danger/75 font-bold text-white dark:bg-krishi-danger/60",
};

export function OfficerOutbreakHeatmap() {
  const { t, lang } = useLanguage();

  return (
    <section className="overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-danger/5 via-krishi-rice/50 to-krishi-soil/5 px-4 py-4 dark:border-krishi-dark-border dark:from-krishi-danger/10 dark:via-krishi-dark-surface dark:to-krishi-soil/10 sm:px-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
              {t("officer.overviewHeatmapTitle")}
            </h2>
            <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
              {t("officer.overviewHeatmapSub")}
            </p>
          </div>
          <Link
            href="/officer/region"
            className="text-xs font-semibold text-krishi-soil hover:underline dark:text-krishi-sun"
          >
            {t("officer.overviewQuickRegion")}
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto p-4 sm:p-5">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr>
              <th className="pb-3 pr-3 text-left text-[11px] font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("officer.overviewHeatmapUnion")}
              </th>
              {outbreakHeatmapDiseases.map((d) => (
                <th
                  key={d.key}
                  className="pb-3 px-1 text-center text-[10px] font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45"
                >
                  {lang === "bn" ? d.diseaseBn : d.diseaseEn}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {outbreakHeatmapRows.map((row) => (
              <tr key={row.unionValue} className="border-t border-krishi-mist/60 dark:border-krishi-dark-border">
                <td className="py-2.5 pr-3 text-xs font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {lang === "bn" ? row.unionBn : row.unionEn}
                </td>
                {row.intensities.map((value, i) => {
                  const level = getOutbreakIntensityLevel(value);
                  return (
                    <td key={outbreakHeatmapDiseases[i]?.key ?? i} className="p-1">
                      <div
                        className={cn(
                          "flex h-10 min-w-[52px] items-center justify-center rounded-lg font-data text-xs transition-colors",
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

      <div className="flex flex-wrap items-center gap-3 border-t border-krishi-mist/80 px-4 py-3 dark:border-krishi-dark-border sm:px-5">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
          {t("officer.overviewHeatmapLegend")}
        </span>
        {(
          [
            ["low", "officer.overviewHeatmapLow"],
            ["medium", "officer.overviewHeatmapMedium"],
            ["high", "officer.overviewHeatmapHigh"],
          ] as const
        ).map(([level, key]) => (
          <span key={level} className="inline-flex items-center gap-1.5 text-[11px] text-krishi-ink/60 dark:text-krishi-dark-text/60">
            <span className={cn("h-3 w-6 rounded", INTENSITY_CLASS[level === "low" ? "low" : level === "medium" ? "medium" : "high"])} />
            {t(key)}
          </span>
        ))}
      </div>
    </section>
  );
}
