"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, ClipboardCheck, MessageSquare } from "lucide-react";
import {
  diseaseAlertBanner,
  mockOfficerProfile,
  officerOverviewStats,
  officerRecentActivity,
  regionMapPins,
} from "@/components/officer/officer-data";
import { OfficerPageHeader, OfficerStatCard } from "@/components/officer/OfficerShared";
import { RegionMiniMap } from "@/components/officer/RegionMiniMap";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";

export function OfficerOverviewPage() {
  const { t, lang } = useLanguage();
  const regionName = lang === "bn" ? mockOfficerProfile.regionBn : mockOfficerProfile.regionEn;
  const topDisease =
    lang === "bn" ? officerOverviewStats.topDiseaseBn : officerOverviewStats.topDiseaseEn;
  const alertDisease =
    lang === "bn" ? diseaseAlertBanner.diseaseBn : diseaseAlertBanner.diseaseEn;

  const alertText = t("officer.alertBanner")
    .replace("{count}", formatNumber(diseaseAlertBanner.farmCount, lang))
    .replace("{disease}", alertDisease);

  return (
    <div className="space-y-5">
      <OfficerPageHeader
        title={t("officer.navOverview")}
        description={t("officer.overviewDesc")}
        action={
          <Button asChild className="bg-krishi-soil hover:bg-krishi-soil/90 dark:bg-krishi-soil dark:hover:bg-krishi-soil/80">
            <Link href="/officer/verification">
              {t("officer.goToQueue")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <OfficerStatCard label={t("officer.statRegion")} value={regionName} />
        <OfficerStatCard
          label={t("officer.statFarmers")}
          value={formatNumber(officerOverviewStats.totalFarmers, lang)}
        />
        <OfficerStatCard
          label={t("officer.statPending")}
          value={formatNumber(officerOverviewStats.pendingVerifications, lang)}
          alert={officerOverviewStats.pendingVerifications > 0}
        />
        <OfficerStatCard
          label={t("officer.statTrend")}
          value={topDisease}
          sub={t("officer.statTrendSub")}
        />
      </div>

      <div className="flex gap-3 rounded-xl border border-krishi-danger/30 bg-krishi-danger/5 p-4 dark:border-krishi-danger/40 dark:bg-krishi-danger/10">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-krishi-danger" aria-hidden />
        <p className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
          {alertText}
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="rounded-xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface lg:col-span-3">
          <h2 className="mb-3 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {t("officer.regionMapTitle")}
          </h2>
          <RegionMiniMap pins={regionMapPins} />
        </div>

        <div className="rounded-xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface lg:col-span-2">
          <h2 className="mb-3 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {t("officer.recentActivity")}
          </h2>
          <ul className="space-y-3">
            {officerRecentActivity.map((item) => {
              const Icon = item.type === "verification" ? ClipboardCheck : MessageSquare;
              return (
                <li key={item.id} className="flex gap-3 text-sm">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-krishi-soil/10 text-krishi-soil dark:bg-krishi-sun/15 dark:text-krishi-sun">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="leading-snug text-krishi-ink dark:text-krishi-dark-text">
                      {lang === "bn" ? item.titleBn : item.titleEn}
                    </p>
                    <p className="mt-0.5 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                      {formatRelativeTime(item.at, lang)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
