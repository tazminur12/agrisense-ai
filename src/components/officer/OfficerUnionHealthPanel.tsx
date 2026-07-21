"use client";

import Link from "next/link";
import type { UnionHealthSnapshot } from "@/components/officer/officer-data";
import { formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

interface OfficerUnionHealthPanelProps {
  unions: UnionHealthSnapshot[];
}

export function OfficerUnionHealthPanel({ unions }: OfficerUnionHealthPanelProps) {
  const { t, lang } = useLanguage();

  return (
    <div className="rounded-2xl border border-krishi-mist/80 bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5">
      <div className="mb-4 flex items-start justify-between gap-2">
        <div>
          <h2 className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
            {t("officer.overviewUnionHealthTitle")}
          </h2>
          <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
            {t("officer.overviewUnionHealthSub")}
          </p>
        </div>
        <Link
          href="/officer/region"
          className="text-xs font-semibold text-krishi-soil hover:underline dark:text-krishi-sun"
        >
          {t("officer.overviewQuickRegion")}
        </Link>
      </div>

      <ul className="space-y-3">
        {unions.map((union) => {
          const name = lang === "bn" ? union.unionBn : union.unionEn;
          const criticalPct = union.total > 0 ? (union.critical / union.total) * 100 : 0;
          const atRiskPct = union.total > 0 ? (union.atRisk / union.total) * 100 : 0;
          const healthyPct = union.total > 0 ? (union.healthy / union.total) * 100 : 0;
          const hasAlert = union.critical > 0 || union.atRisk > 0;

          return (
            <li
              key={union.unionValue}
              className={cn(
                "rounded-xl border p-3.5",
                hasAlert
                  ? "border-krishi-sun/30 bg-krishi-sun/5 dark:border-krishi-sun/20 dark:bg-krishi-sun/5"
                  : "border-krishi-mist/80 bg-krishi-rice/25 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/25"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {name}
                </p>
                <span className="font-data text-xs font-semibold text-krishi-ink/50 dark:text-krishi-dark-text/50">
                  {formatNumber(union.total, lang)} {t("officer.farmersReached")}
                </span>
              </div>
              <div className="mt-2.5 flex h-2 overflow-hidden rounded-full bg-krishi-mist dark:bg-krishi-dark-border">
                {criticalPct > 0 ? (
                  <div
                    className="bg-krishi-danger"
                    style={{ width: `${criticalPct}%` }}
                    title={t("officer.healthCritical")}
                  />
                ) : null}
                {atRiskPct > 0 ? (
                  <div
                    className="bg-krishi-sun"
                    style={{ width: `${atRiskPct}%` }}
                    title={t("officer.healthAtRisk")}
                  />
                ) : null}
                {healthyPct > 0 ? (
                  <div
                    className="bg-krishi-sprout"
                    style={{ width: `${healthyPct}%` }}
                    title={t("officer.healthHealthy")}
                  />
                ) : null}
              </div>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-krishi-ink/55 dark:text-krishi-dark-text/55">
                {union.critical > 0 ? (
                  <span className="text-krishi-danger">
                    {t("officer.healthCritical")}: {formatNumber(union.critical, lang)}
                  </span>
                ) : null}
                {union.atRisk > 0 ? (
                  <span className="text-krishi-soil dark:text-krishi-sun">
                    {t("officer.healthAtRisk")}: {formatNumber(union.atRisk, lang)}
                  </span>
                ) : null}
                <span className="text-krishi-leaf">
                  {t("officer.healthHealthy")}: {formatNumber(union.healthy, lang)}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
