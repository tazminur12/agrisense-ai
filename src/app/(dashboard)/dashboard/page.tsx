"use client";

import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { WeatherAlertBanner } from "@/components/dashboard/WeatherAlertBanner";
import { OnboardingSetupBanner } from "@/components/onboarding/OnboardingSetupBanner";
import { StatCards } from "@/components/dashboard/StatCards";
import { RecentDiseaseReports } from "@/components/dashboard/RecentDiseaseReports";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { CropHealthChart } from "@/components/dashboard/CropHealthChart";
import {
  fetchDashboardData,
  type DashboardData,
} from "@/components/dashboard/dashboard-data";
import { useLanguage } from "@/hooks/useLanguage";
import { formatDisplayDate } from "@/lib/format-date";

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
        if (!cancelled) {
          setData(result);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const today = formatDisplayDate(new Date(), lang);
  const showAlert = !alertDismissed && data?.weatherAlert;

  return (
    <div className="space-y-6">
      <OnboardingSetupBanner />

      {showAlert && (
        <WeatherAlertBanner
          alert={data.weatherAlert!}
          onDismiss={() => setAlertDismissed(true)}
        />
      )}

      <header>
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-8 w-64 md:h-9" />
            <Skeleton className="h-5 w-40" />
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
              {t("dashboard.welcome")}, {data?.farmerName}
            </h1>
            <p className="mt-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70 md:text-base">
              {today}
            </p>
          </>
        )}
      </header>

      <StatCards stats={data?.stats ?? mockFallbackStats} isLoading={isLoading} />

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <RecentDiseaseReports
            reports={data?.recentDiseaseReports ?? []}
            isLoading={isLoading}
          />
        </div>
        <div className="lg:col-span-2">
          <CropHealthChart
            data={data?.cropHealthTrend ?? []}
            isLoading={isLoading}
          />
        </div>
      </div>

      <QuickActions isLoading={isLoading} />
    </div>
  );
}

const mockFallbackStats = {
  totalFarms: 0,
  activeCrops: 0,
  diseaseAlertsThisWeek: 0,
  todayWeather: { temperatureC: 0, condition: "sunny" as const },
};
