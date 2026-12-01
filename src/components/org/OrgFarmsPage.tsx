"use client";

import Link from "next/link";
import { buildOrgFarmReportRows } from "@/components/org/org-data";
import { OrgPageHeader } from "@/components/org/OrgShared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";

export function OrgFarmsPage() {
  const { lang, t } = useLanguage();
  const rows = buildOrgFarmReportRows(lang);

  return (
    <div className="space-y-6">
      <OrgPageHeader
        title={t("org.farmsTitle")}
        description={t("org.farmsDesc")}
        action={
          <Button asChild size="lg" className="h-11 min-h-11">
            <Link href="/org/reports">{t("org.exportReportsCta")}</Link>
          </Button>
        }
      />

      <div className="overflow-x-auto rounded-2xl border border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-krishi-mist bg-krishi-mist/30 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
            <tr>
              <th className="px-4 py-3 font-semibold">{t("org.colFarm")}</th>
              <th className="px-4 py-3 font-semibold">{t("org.colOwner")}</th>
              <th className="px-4 py-3 font-semibold">{t("org.colUnion")}</th>
              <th className="px-4 py-3 font-semibold">{t("org.colCrop")}</th>
              <th className="px-4 py-3 font-semibold">{t("org.colLand")}</th>
              <th className="px-4 py-3 font-semibold">{t("org.colExpenses")}</th>
              <th className="px-4 py-3 font-semibold">{t("org.colHarvest")}</th>
              <th className="px-4 py-3 font-semibold">{t("org.colDisease")}</th>
              <th className="px-4 py-3 font-semibold">{t("org.colStatus")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.farmId}
                className="border-b border-krishi-mist/70 last:border-0 dark:border-krishi-dark-border"
              >
                <td className="px-4 py-3 font-medium text-krishi-ink dark:text-krishi-dark-text">
                  {row.farmName}
                </td>
                <td className="px-4 py-3 text-krishi-ink/80 dark:text-krishi-dark-text/80">
                  {row.ownerName}
                </td>
                <td className="px-4 py-3">{row.union}</td>
                <td className="px-4 py-3">{row.crop}</td>
                <td className="px-4 py-3 font-mono">
                  {formatNumber(row.landSize, lang)} {row.landUnit}
                </td>
                <td className="px-4 py-3 font-mono">
                  ৳{formatNumber(row.expensesBdt, lang)}
                </td>
                <td className="px-4 py-3 font-mono">
                  {formatNumber(Math.round(row.harvestKg), lang)} kg
                </td>
                <td className="px-4 py-3 font-mono">
                  {formatNumber(row.diseaseCount, lang)}
                </td>
                <td className="px-4 py-3">
                  <Badge
                    variant={row.status === "at_risk" ? "warning" : "secondary"}
                  >
                    {row.status === "at_risk"
                      ? t("org.statusAtRisk")
                      : row.status === "inactive"
                        ? t("org.statusInactive")
                        : t("org.statusActive")}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
