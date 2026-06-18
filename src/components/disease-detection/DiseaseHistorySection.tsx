"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Filter } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { ConfidenceBadge } from "@/components/disease-detection/ConfidenceBadge";
import { EmptyCropIllustration } from "@/components/illustrations/EmptyCropIllustration";
import { useLanguage } from "@/hooks/useLanguage";
import { formatPercent, formatShortDate } from "@/lib/format-date";
import type { DiseaseHistoryReport } from "@/components/disease-detection/disease-detection-data";
import { mockFarms } from "@/components/disease-detection/disease-detection-data";
import { cn } from "@/lib/utils";

interface DiseaseHistorySectionProps {
  reports: DiseaseHistoryReport[];
}

export function DiseaseHistorySection({ reports }: DiseaseHistorySectionProps) {
  const { lang, t } = useLanguage();
  const [farmFilter, setFarmFilter] = useState<string>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedReport, setSelectedReport] = useState<DiseaseHistoryReport | null>(null);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      if (farmFilter !== "all" && report.farmId !== farmFilter) return false;

      const detected = new Date(report.detectedAt);
      if (dateFrom) {
        const from = new Date(dateFrom);
        from.setHours(0, 0, 0, 0);
        if (detected < from) return false;
      }
      if (dateTo) {
        const to = new Date(dateTo);
        to.setHours(23, 59, 59, 999);
        if (detected > to) return false;
      }
      return true;
    });
  }, [reports, farmFilter, dateFrom, dateTo]);

  const hasNoReports = reports.length === 0;
  const hasNoFilteredResults = !hasNoReports && filteredReports.length === 0;

  return (
    <section aria-labelledby="history-heading">
      <Card>
        <CardHeader>
          <CardTitle id="history-heading" className="text-base md:text-lg">
            {t("diseaseDetection.historyTitle")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {!hasNoReports && (
            <div className="grid gap-4 rounded-xl border border-krishi-mist p-4 dark:border-krishi-dark-border sm:grid-cols-3">
              <div className="flex items-center gap-2 sm:col-span-3">
                <Filter className="h-4 w-4 text-krishi-leaf" aria-hidden />
                <span className="text-sm font-medium">{t("diseaseDetection.filters")}</span>
              </div>
              <div className="space-y-2">
                <Label htmlFor="history-farm-filter">{t("diseaseDetection.filterFarm")}</Label>
                <Select value={farmFilter} onValueChange={setFarmFilter}>
                  <SelectTrigger id="history-farm-filter">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t("diseaseDetection.allFarms")}</SelectItem>
                    {mockFarms.map((farm) => (
                      <SelectItem key={farm.id} value={farm.id}>
                        {lang === "bn" ? farm.nameBn : farm.nameEn}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="date-from">{t("diseaseDetection.dateFrom")}</Label>
                <Input
                  id="date-from"
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date-to">{t("diseaseDetection.dateTo")}</Label>
                <Input
                  id="date-to"
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="h-11"
                />
              </div>
            </div>
          )}

          {hasNoReports ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <EmptyCropIllustration className="mb-4 h-24 w-28" />
              <p className="text-base font-medium text-krishi-ink dark:text-krishi-dark-text">
                {t("diseaseDetection.emptyTitle")}
              </p>
              <p className="mt-1 max-w-sm text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("diseaseDetection.emptyDesc")}
              </p>
            </div>
          ) : hasNoFilteredResults ? (
            <p className="py-8 text-center text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("diseaseDetection.noFilterResults")}
            </p>
          ) : (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-krishi-mist text-left dark:border-krishi-dark-border">
                      <th className="pb-3 pr-4 font-medium text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {t("diseaseDetection.colImage")}
                      </th>
                      <th className="pb-3 pr-4 font-medium text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {t("diseaseDetection.colCrop")}
                      </th>
                      <th className="pb-3 pr-4 font-medium text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {t("diseaseDetection.colDisease")}
                      </th>
                      <th className="pb-3 pr-4 font-medium text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {t("diseaseDetection.colDate")}
                      </th>
                      <th className="pb-3 font-medium text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {t("dashboard.confidence")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredReports.map((report) => (
                      <HistoryRow
                        key={report.id}
                        report={report}
                        lang={lang}
                        onSelect={() => setSelectedReport(report)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3 md:hidden">
                {filteredReports.map((report) => (
                  <HistoryCard
                    key={report.id}
                    report={report}
                    lang={lang}
                    onSelect={() => setSelectedReport(report)}
                  />
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <ReportDetailDialog
        report={selectedReport}
        lang={lang}
        onClose={() => setSelectedReport(null)}
        closeLabel={t("common.cancel")}
      />
    </section>
  );
}

function HistoryRow({
  report,
  lang,
  onSelect,
}: {
  report: DiseaseHistoryReport;
  lang: "bn" | "en";
  onSelect: () => void;
}) {
  const cropName = lang === "bn" ? report.cropNameBn : report.cropNameEn;
  const diseaseName =
    lang === "bn" ? report.diseaseName.bn : report.diseaseName.en;

  return (
    <tr
      className="cursor-pointer border-b border-krishi-mist transition-colors hover:bg-krishi-mist/40 dark:border-krishi-dark-border dark:hover:bg-krishi-dark-border/40"
      onClick={onSelect}
      onKeyDown={(e) => e.key === "Enter" && onSelect()}
      tabIndex={0}
      role="button"
    >
      <td className="py-3 pr-4">
        <div className="relative h-10 w-10 overflow-hidden rounded-lg border border-krishi-mist dark:border-krishi-dark-border">
          <Image src={report.imageUrl} alt="" fill sizes="40px" className="object-cover" />
        </div>
      </td>
      <td className="py-3 pr-4">{cropName}</td>
      <td className="py-3 pr-4 font-medium">{diseaseName}</td>
      <td className="py-3 pr-4">{formatShortDate(report.detectedAt, lang)}</td>
      <td className="py-3">{formatPercent(report.confidence, lang)}</td>
    </tr>
  );
}

function HistoryCard({
  report,
  lang,
  onSelect,
}: {
  report: DiseaseHistoryReport;
  lang: "bn" | "en";
  onSelect: () => void;
}) {
  const { t } = useLanguage();
  const cropName = lang === "bn" ? report.cropNameBn : report.cropNameEn;
  const diseaseName =
    lang === "bn" ? report.diseaseName.bn : report.diseaseName.en;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex w-full items-center gap-3 rounded-xl border border-krishi-mist p-3 text-left transition-colors",
        "hover:bg-krishi-mist/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
        "dark:border-krishi-dark-border dark:hover:bg-krishi-dark-border/40 dark:focus-visible:ring-offset-krishi-dark-bg"
      )}
    >
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-krishi-mist dark:border-krishi-dark-border">
        <Image src={report.imageUrl} alt="" fill sizes="56px" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{diseaseName}</p>
        <p className="mt-0.5 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {cropName} · {formatShortDate(report.detectedAt, lang)}
        </p>
      </div>
      <span className="shrink-0 font-mono text-sm font-semibold text-krishi-leaf">
        {formatPercent(report.confidence, lang)}
      </span>
      <span className="sr-only">{t("diseaseDetection.viewDetails")}</span>
    </button>
  );
}

function ReportDetailDialog({
  report,
  lang,
  onClose,
  closeLabel,
}: {
  report: DiseaseHistoryReport | null;
  lang: "bn" | "en";
  onClose: () => void;
  closeLabel: string;
}) {
  const { t } = useLanguage();

  if (!report) return null;

  const diseaseName =
    lang === "bn" ? report.diseaseName.bn : report.diseaseName.en;
  const cause = lang === "bn" ? report.cause.bn : report.cause.en;
  const treatmentSteps =
    lang === "bn" ? report.treatment.bn : report.treatment.en;
  const pesticide =
    lang === "bn" ? report.pesticide.bn : report.pesticide.en;
  const cropName = lang === "bn" ? report.cropNameBn : report.cropNameEn;
  const farmName = lang === "bn" ? report.farmNameBn : report.farmNameEn;

  return (
    <Dialog open={!!report} onOpenChange={(open) => !open && onClose()}>
      <DialogContent closeLabel={closeLabel} className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{diseaseName}</DialogTitle>
        </DialogHeader>

        <div className="flex items-center gap-4">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-krishi-mist dark:border-krishi-dark-border">
            <Image src={report.imageUrl} alt="" fill sizes="80px" className="object-cover" />
          </div>
          <div className="space-y-1 text-sm">
            <p>
              <span className="text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("diseaseDetection.colCrop")}:{" "}
              </span>
              {cropName}
            </p>
            <p>
              <span className="text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("diseaseDetection.selectFarm")}:{" "}
              </span>
              {farmName}
            </p>
            <p>
              <span className="text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("diseaseDetection.colDate")}:{" "}
              </span>
              {formatShortDate(report.detectedAt, lang)}
            </p>
          </div>
          <ConfidenceBadge confidence={report.confidence} lang={lang} size="sm" />
        </div>

        <Separator />

        <section>
          <h3 className="text-sm font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {t("diseaseDetection.cause")}
          </h3>
          <p className="mt-2 text-sm leading-relaxed">{cause}</p>
        </section>

        <section>
          <h3 className="text-sm font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {t("diseaseDetection.treatment")}
          </h3>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
            {treatmentSteps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>

        <section>
          <h3 className="text-sm font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {t("diseaseDetection.pesticide")}
          </h3>
          <p className="mt-2 text-sm leading-relaxed">{pesticide}</p>
        </section>
      </DialogContent>
    </Dialog>
  );
}
