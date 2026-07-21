"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { WeatherAlertBanner } from "@/components/dashboard/WeatherAlertBanner";
import { OnboardingSetupBanner } from "@/components/onboarding/OnboardingSetupBanner";
import { StatCards } from "@/components/dashboard/StatCards";
import { RecentDiseaseReports } from "@/components/dashboard/RecentDiseaseReports";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { CropHealthChart } from "@/components/dashboard/CropHealthChart";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import {
  fetchDashboardData,
  type DashboardData,
} from "@/components/dashboard/dashboard-data";
import { useLanguage } from "@/hooks/useLanguage";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const { lang, t } = useLanguage();
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [alertDismissed, setAlertDismissed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      try {
        const result = await fetchDashboardData();
        if (!cancelled) setData(result);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const today = formatDisplayDate(new Date(), lang);
  const showAlert = !alertDismissed && data?.weatherAlert;
  const stats = data?.stats ?? mockFallbackStats;

  return (
    <div className="space-y-6">
      <OnboardingSetupBanner />

      {showAlert && data?.weatherAlert && (
        <WeatherAlertBanner
          alert={data.weatherAlert}
          onDismiss={() => setAlertDismissed(true)}
        />
      )}

      <section
        className={cn(
          "relative overflow-hidden rounded-2xl border border-krishi-mist/80",
          "bg-gradient-to-br from-krishi-canopy via-[#1f5c4a] to-[#2f2418]",
          "px-5 py-6 text-white sm:px-7 sm:py-8"
        )}
      >
        <div
          className="pointer-events-none absolute -right-12 -top-16 h-52 w-52 rounded-full bg-krishi-sun/25 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-20 left-1/4 h-40 w-40 rounded-full bg-krishi-sprout/20 blur-3xl"
          aria-hidden
        />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-8 w-64 bg-white/20" />
                <Skeleton className="h-5 w-40 bg-white/15" />
              </div>
            ) : (
              <>
                <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-krishi-sprout/90">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden />
                  {t("dashboard.overview")}
                </p>
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
                  {t("dashboard.welcome")}, {data?.farmerName}
                </h1>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/75">
                  <span>{today}</span>
                  {data?.location ? (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden />
                      {data.location}
                    </span>
                  ) : null}
                </div>
                <p className="max-w-xl text-sm text-white/70">
                  {t("dashboard.overviewDesc")}
                </p>
              </>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              asChild
              size="lg"
              className="min-h-[44px] border-0 bg-krishi-sun text-krishi-ink hover:bg-krishi-sun/90"
            >
              <Link href="/disease-detection">{t("dashboard.detectDisease")}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="min-h-[44px] border-0 bg-white/15 text-white hover:bg-white/25"
            >
              <Link href="/ai-assistant">{t("dashboard.chatWithAI")}</Link>
            </Button>
          </div>
        </div>

        {!isLoading && (
          <div className="relative mt-6 grid gap-3 sm:grid-cols-3">
            <MiniStat
              label={t("dashboard.statListings")}
              value={formatNumber(stats.activeListings ?? 0, lang)}
            />
            <MiniStat
              label={t("dashboard.statDeliveries")}
              value={formatNumber(stats.pendingDeliveries ?? 0, lang)}
            />
            <MiniStat
              label={t("dashboard.statPlans")}
              value={formatNumber(stats.cropPlans ?? 0, lang)}
            />
          </div>
        )}
      </section>

      <StatCards stats={stats} isLoading={isLoading} />

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <RecentDiseaseReports
            reports={data?.recentDiseaseReports ?? []}
            isLoading={isLoading}
          />
          <QuickActions isLoading={isLoading} />
        </div>
        <div className="space-y-6 lg:col-span-2">
          <CropHealthChart
            data={data?.cropHealthTrend ?? []}
            isLoading={isLoading}
          />
          <RecentActivity
            items={data?.activity ?? []}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm">
      <p className="text-xs text-white/65">{label}</p>
      <p className="mt-1 font-mono text-xl font-semibold">{value}</p>
    </div>
  );
}

const mockFallbackStats = {
  totalFarms: 0,
  activeCrops: 0,
  diseaseAlertsThisWeek: 0,
  todayWeather: { temperatureC: 0, condition: "sunny" as const },
  activeListings: 0,
  pendingDeliveries: 0,
  unpaidOrders: 0,
  cropPlans: 0,
};
