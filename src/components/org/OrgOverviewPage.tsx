"use client";

import Link from "next/link";
import {
  AlertTriangle,
  BarChart3,
  FileSpreadsheet,
  Sprout,
  Users,
} from "lucide-react";
import {
  buildOrgAggregates,
  buildOrgFarmReportRows,
  mockOrgProfile,
} from "@/components/org/org-data";
import { OrgPageHeader, OrgStatCard } from "@/components/org/OrgShared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";

export function OrgOverviewPage() {
  const { lang, t } = useLanguage();
  const aggregates = buildOrgAggregates(lang);
  const rows = buildOrgFarmReportRows(lang).slice(0, 3);
  const orgName = lang === "bn" ? mockOrgProfile.nameBn : mockOrgProfile.nameEn;
  const region =
    lang === "bn" ? mockOrgProfile.regionBn : mockOrgProfile.regionEn;

  return (
    <div className="space-y-6">
      <OrgPageHeader
        title={t("org.overviewTitle")}
        description={t("org.overviewDesc")
          .replace("{org}", orgName)
          .replace("{region}", region)}
        action={
          <Button asChild size="lg" className="h-11 min-h-11">
            <Link href="/org/reports">
              <FileSpreadsheet className="h-4 w-4" />
              {t("org.exportReportsCta")}
            </Link>
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <OrgStatCard
          label={t("org.statFarms")}
          value={formatNumber(aggregates.farmCount, lang)}
          sub={t("org.statFarmsHint")}
        />
        <OrgStatCard
          label={t("org.statExpenses")}
          value={`৳${formatNumber(aggregates.totalExpensesBdt, lang)}`}
          sub={t("org.statExpensesHint")}
        />
        <OrgStatCard
          label={t("org.statHarvest")}
          value={`${formatNumber(Math.round(aggregates.totalHarvestKg), lang)} kg`}
          sub={t("org.statHarvestHint")}
        />
        <OrgStatCard
          label={t("org.statAtRisk")}
          value={formatNumber(aggregates.atRiskFarms, lang)}
          sub={t("org.statAtRiskHint")}
          alert={aggregates.atRiskFarms > 0}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <Users className="h-4 w-4 text-krishi-leaf" />
            <h2 className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
              {t("org.quickActions")}
            </h2>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Button asChild variant="outline" className="h-11 min-h-11 justify-start">
              <Link href="/org/farms">
                <Sprout className="h-4 w-4" />
                {t("org.navFarms")}
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-11 min-h-11 justify-start">
              <Link href="/org/reports">
                <BarChart3 className="h-4 w-4" />
                {t("org.navReports")}
              </Link>
            </Button>
          </div>
        </section>

        <section className="rounded-2xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-krishi-sun" />
            <h2 className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
              {t("org.portfolioSnapshot")}
            </h2>
          </div>
          <ul className="space-y-3">
            {rows.map((row) => (
              <li
                key={row.farmId}
                className="flex items-center justify-between gap-3 rounded-xl border border-krishi-mist/70 px-3 py-2.5 dark:border-krishi-dark-border"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                    {row.farmName}
                  </p>
                  <p className="truncate text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                    {row.ownerName} · {row.crop}
                  </p>
                </div>
                <Badge
                  variant={row.status === "at_risk" ? "warning" : "secondary"}
                  className="shrink-0"
                >
                  {row.status === "at_risk"
                    ? t("org.statusAtRisk")
                    : row.status === "inactive"
                      ? t("org.statusInactive")
                      : t("org.statusActive")}
                </Badge>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
