"use client";

import { useMemo, useState } from "react";
import {
  FileDown,
  FileSpreadsheet,
  Filter,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  buildOrgAggregates,
  buildOrgFarmReportRows,
  mockOrgProfile,
  type OrgFarmStatus,
} from "@/components/org/org-data";
import { OrgPageHeader, OrgStatCard } from "@/components/org/OrgShared";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";
import {
  exportOrgReportExcel,
  exportOrgReportPdf,
  type OrgExportLabels,
} from "@/lib/org/export-report";
import { toast } from "sonner";

export function OrgReportsPage() {
  const { lang, t } = useLanguage();
  const [statusFilter, setStatusFilter] = useState<"all" | OrgFarmStatus>("all");
  const [exporting, setExporting] = useState<"pdf" | "excel" | null>(null);

  const allRows = useMemo(() => buildOrgFarmReportRows(lang), [lang]);
  const rows = useMemo(
    () =>
      statusFilter === "all"
        ? allRows
        : allRows.filter((row) => row.status === statusFilter),
    [allRows, statusFilter]
  );
  const aggregates = useMemo(() => {
    const base = buildOrgAggregates(lang);
    if (statusFilter === "all") return base;
    return {
      ...base,
      farmCount: rows.length,
      totalExpensesBdt: rows.reduce((s, r) => s + r.expensesBdt, 0),
      totalHarvestKg: rows.reduce((s, r) => s + r.harvestKg, 0),
      totalDiseaseReports: rows.reduce((s, r) => s + r.diseaseCount, 0),
      activeWorkers: rows.reduce((s, r) => s + r.workersActive, 0),
      atRiskFarms: rows.filter((r) => r.status === "at_risk").length,
      totalLandBighaApprox: rows.reduce((s, r) => {
        if (r.landUnit === "bigha") return s + r.landSize;
        if (r.landUnit === "acre") return s + r.landSize * 3;
        if (r.landUnit === "hectare") return s + r.landSize * 7.5;
        return s + r.landSize;
      }, 0),
    };
  }, [lang, rows, statusFilter]);

  const orgName = lang === "bn" ? mockOrgProfile.nameBn : mockOrgProfile.nameEn;
  const region =
    lang === "bn" ? mockOrgProfile.regionBn : mockOrgProfile.regionEn;

  const exportLabels: OrgExportLabels = {
    title: t("org.exportTitle"),
    orgName: t("org.exportOrg"),
    region: t("org.exportRegion"),
    generatedAt: t("org.exportGenerated"),
    farmName: t("org.colFarm"),
    owner: t("org.colOwner"),
    location: t("org.colLocation"),
    union: t("org.colUnion"),
    crop: t("org.colCrop"),
    land: t("org.colLand"),
    status: t("org.colStatus"),
    expenses: t("org.colExpenses"),
    harvestKg: t("org.colHarvest"),
    disease: t("org.colDisease"),
    workers: t("org.colWorkers"),
    summaryTitle: t("org.exportSummary"),
    farmCount: t("org.statFarms"),
    totalLand: t("org.statLand"),
    totalExpenses: t("org.statExpenses"),
    totalHarvest: t("org.statHarvest"),
    diseaseReports: t("org.statDisease"),
    activeWorkers: t("org.statWorkers"),
    atRisk: t("org.statAtRisk"),
    statusActive: t("org.statusActive"),
    statusAtRisk: t("org.statusAtRisk"),
    statusInactive: t("org.statusInactive"),
  };

  const chartData = rows.map((row) => ({
    name: row.farmName,
    expenses: row.expensesBdt,
    harvest: Math.round(row.harvestKg),
  }));

  const handleExport = async (kind: "pdf" | "excel") => {
    if (rows.length === 0) {
      toast.error(t("org.exportEmpty"));
      return;
    }
    setExporting(kind);
    try {
      const stamp = new Date().toISOString().slice(0, 10);
      const payload = {
        labels: exportLabels,
        orgName,
        region,
        rows,
        aggregates,
      };
      if (kind === "excel") {
        exportOrgReportExcel({
          ...payload,
          filename: `agrisense-org-report-${stamp}.xlsx`,
        });
      } else {
        exportOrgReportPdf({
          ...payload,
          filename: `agrisense-org-report-${stamp}.pdf`,
        });
      }
      toast.success(
        kind === "excel" ? t("org.exportExcelDone") : t("org.exportPdfDone")
      );
    } catch {
      toast.error(t("org.exportFailed"));
    } finally {
      setExporting(null);
    }
  };

  return (
    <div className="space-y-6">
      <OrgPageHeader
        title={t("org.reportsTitle")}
        description={t("org.reportsDesc")}
        action={
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              size="lg"
              className="h-11 min-h-11"
              disabled={exporting !== null}
              onClick={() => void handleExport("excel")}
            >
              <FileSpreadsheet className="h-4 w-4" />
              {exporting === "excel"
                ? t("org.exporting")
                : t("org.exportExcel")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 min-h-11"
              disabled={exporting !== null}
              onClick={() => void handleExport("pdf")}
            >
              <FileDown className="h-4 w-4" />
              {exporting === "pdf" ? t("org.exporting") : t("org.exportPdf")}
            </Button>
          </div>
        }
      />

      <div className="flex flex-col gap-3 rounded-2xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:flex-row sm:items-end">
        <div className="space-y-2 sm:min-w-[220px]">
          <Label className="inline-flex items-center gap-2">
            <Filter className="h-3.5 w-3.5" />
            {t("org.filterStatus")}
          </Label>
          <Select
            value={statusFilter}
            onValueChange={(value) =>
              setStatusFilter(value as "all" | OrgFarmStatus)
            }
          >
            <SelectTrigger className="h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("org.filterAll")}</SelectItem>
              <SelectItem value="active">{t("org.statusActive")}</SelectItem>
              <SelectItem value="at_risk">{t("org.statusAtRisk")}</SelectItem>
              <SelectItem value="inactive">{t("org.statusInactive")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {t("org.filterHint").replace(
            "{count}",
            formatNumber(rows.length, lang)
          )}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <OrgStatCard
          label={t("org.statFarms")}
          value={formatNumber(aggregates.farmCount, lang)}
        />
        <OrgStatCard
          label={t("org.statExpenses")}
          value={`৳${formatNumber(aggregates.totalExpensesBdt, lang)}`}
        />
        <OrgStatCard
          label={t("org.statHarvest")}
          value={`${formatNumber(Math.round(aggregates.totalHarvestKg), lang)} kg`}
        />
        <OrgStatCard
          label={t("org.statDisease")}
          value={formatNumber(aggregates.totalDiseaseReports, lang)}
        />
      </div>

      <section className="rounded-2xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5">
        <h2 className="mb-4 text-base font-semibold text-krishi-ink dark:text-krishi-dark-text">
          {t("org.chartTitle")}
        </h2>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E4ECE6" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="expenses" fill="#1B4D3E" name={t("org.colExpenses")} radius={6} />
              <Bar dataKey="harvest" fill="#3F8C5F" name={t("org.colHarvest")} radius={6} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
