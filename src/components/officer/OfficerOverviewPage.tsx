"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, ArrowRight } from "lucide-react";
import {
  buildDashboardPriorities,
  buildUnionHealthSnapshot,
  buildUpcomingScheduleItems,
  diseaseAlertBanner,
  isAdvisoryActive,
  loadRegionFarmers,
  mockOfficerProfile,
  officerOverviewStats,
  officerRecentActivity,
  regionFarmers,
  regionMapPins,
  type RegionFarmer,
} from "@/components/officer/officer-data";
import { OfficerDailyBrief } from "@/components/officer/OfficerDailyBrief";
import { OfficerAdvisoryPreview } from "@/components/officer/OfficerAdvisoryPreview";
import { OfficerMiniTrendChart } from "@/components/officer/OfficerMiniTrendChart";
import { OfficerOutbreakHeatmap } from "@/components/officer/OfficerOutbreakHeatmap";
import { OfficerOverviewGreeting } from "@/components/officer/OfficerOverviewGreeting";
import { OfficerQuickActions } from "@/components/officer/OfficerQuickActions";
import { OfficerRecentActivityFeed } from "@/components/officer/OfficerRecentActivityFeed";
import { OfficerSeasonCalendar } from "@/components/officer/OfficerSeasonCalendar";
import { OfficerTodayPriorities } from "@/components/officer/OfficerTodayPriorities";
import { OfficerUnionHealthPanel } from "@/components/officer/OfficerUnionHealthPanel";
import { OfficerUpcomingSchedule } from "@/components/officer/OfficerUpcomingSchedule";
import { OfficerWeatherInsight } from "@/components/officer/OfficerWeatherInsight";
import { OfficerPageHeader, OfficerStatCard } from "@/components/officer/OfficerShared";
import { RegionMiniMap } from "@/components/officer/RegionMiniMap";
import { Button } from "@/components/ui/button";
import { useAdvisory } from "@/context/AdvisoryContext";
import { formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

export function OfficerOverviewPage() {
  const { t, lang } = useLanguage();
  const { threads, activeCount } = useAdvisory();
  const [farmers, setFarmers] = useState<RegionFarmer[]>(regionFarmers);

  useEffect(() => {
    setFarmers(loadRegionFarmers());
  }, []);

  const regionName = lang === "bn" ? mockOfficerProfile.regionBn : mockOfficerProfile.regionEn;
  const topDisease =
    lang === "bn" ? officerOverviewStats.topDiseaseBn : officerOverviewStats.topDiseaseEn;
  const alertDisease =
    lang === "bn" ? diseaseAlertBanner.diseaseBn : diseaseAlertBanner.diseaseEn;

  const priorities = useMemo(() => buildDashboardPriorities(), []);
  const unionHealth = useMemo(() => buildUnionHealthSnapshot(farmers), [farmers]);
  const upcoming = useMemo(() => buildUpcomingScheduleItems(), []);
  const advisoryPreview = useMemo(
    () =>
      [...threads]
        .filter((thread) => isAdvisoryActive(thread.status))
        .sort((a, b) => {
          if (a.priority !== b.priority) {
            return a.priority === "urgent" ? -1 : 1;
          }
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        })
        .slice(0, 3),
    [threads]
  );
  const openAdvisory = activeCount;

  const alertText = t("officer.alertBanner")
    .replace("{count}", formatNumber(diseaseAlertBanner.farmCount, lang))
    .replace("{disease}", alertDisease);

  return (
    <div className="space-y-5">
      <OfficerPageHeader
        title={t("officer.navOverview")}
        description={t("officer.overviewDesc")}
        action={
          <Button asChild className="h-11 bg-krishi-soil hover:bg-krishi-soil/90 dark:bg-krishi-soil dark:hover:bg-krishi-soil/80">
            <Link href="/officer/verification">
              {t("officer.goToQueue")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        }
      />

      <OfficerOverviewGreeting />

      <OfficerQuickActions />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <OfficerStatCard label={t("officer.statFarmers")} value={formatNumber(officerOverviewStats.totalFarmers, lang)} />
        <OfficerStatCard
          label={t("officer.statPending")}
          value={formatNumber(officerOverviewStats.pendingVerifications, lang)}
          alert={officerOverviewStats.pendingVerifications > 0}
        />
        <OfficerStatCard
          label={t("officer.statOpenAdvisory")}
          value={formatNumber(openAdvisory, lang)}
          alert={openAdvisory > 0}
        />
        <OfficerStatCard
          label={t("officer.statTrend")}
          value={topDisease}
          sub={t("officer.statTrendSub")}
        />
        <OfficerStatCard label={t("officer.statRegion")} value={regionName} />
      </div>

      <div className="flex gap-3 rounded-xl border border-krishi-danger/30 bg-krishi-danger/5 p-4 dark:border-krishi-danger/40 dark:bg-krishi-danger/10">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-krishi-danger" aria-hidden />
        <p className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
          {alertText}
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <OfficerWeatherInsight />
        <OfficerMiniTrendChart />
      </div>

      <OfficerDailyBrief />

      <OfficerOutbreakHeatmap />

      <OfficerSeasonCalendar />

      <div className="grid gap-5 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-3">
          <div className="rounded-2xl border border-krishi-mist/80 bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5">
            <h2 className="mb-3 text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
              {t("officer.regionMapTitle")}
            </h2>
            <RegionMiniMap pins={regionMapPins} />
          </div>
          <OfficerUnionHealthPanel unions={unionHealth} />
        </div>
        <div className="lg:col-span-2">
          <OfficerTodayPriorities items={priorities} />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <OfficerUpcomingSchedule items={upcoming} />
        <OfficerAdvisoryPreview threads={advisoryPreview} />
      </div>

      <OfficerRecentActivityFeed items={officerRecentActivity} />
    </div>
  );
}
