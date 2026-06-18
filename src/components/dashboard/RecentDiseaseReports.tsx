"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/hooks/useLanguage";
import { formatPercent, formatShortDate } from "@/lib/format-date";
import type { DiseaseReport } from "@/components/dashboard/dashboard-data";

interface RecentDiseaseReportsProps {
  reports: DiseaseReport[];
  isLoading?: boolean;
}

export function RecentDiseaseReports({ reports, isLoading }: RecentDiseaseReportsProps) {
  const { lang, t } = useLanguage();

  if (isLoading) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-16" />
        </CardHeader>
        <CardContent className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="h-12 w-12 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-28" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base md:text-lg">
          {t("dashboard.recentDiseaseReports")}
        </CardTitle>
        <Link
          href="/disease-detection"
          className="inline-flex items-center gap-1 text-sm font-medium text-krishi-leaf hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-sm dark:focus-visible:ring-offset-krishi-dark-bg"
        >
          {t("dashboard.viewAll")}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </CardHeader>
      <CardContent>
        {reports.length === 0 ? (
          <p className="py-6 text-center text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {t("dashboard.noRecentReports")}
          </p>
        ) : (
          <ul className="divide-y divide-krishi-mist dark:divide-krishi-dark-border">
            {reports.slice(0, 5).map((report) => {
              const diseaseName =
                lang === "bn" ? report.diseaseNameBn : report.diseaseNameEn;

              return (
                <li key={report.id}>
                  <Link
                    href="/disease-detection"
                    className="flex items-center gap-3 py-3 transition-colors hover:bg-krishi-mist/40 -mx-2 px-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:hover:bg-krishi-dark-border/40 dark:focus-visible:ring-offset-krishi-dark-bg"
                  >
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-krishi-mist dark:border-krishi-dark-border">
                      <Image
                        src={report.cropThumbnail}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-krishi-ink dark:text-krishi-dark-text">
                        {diseaseName}
                      </p>
                      <p className="mt-0.5 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {t("dashboard.confidence")}:{" "}
                        {formatPercent(report.confidence, lang)}
                        <span className="mx-1.5">·</span>
                        {formatShortDate(report.detectedAt, lang)}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
