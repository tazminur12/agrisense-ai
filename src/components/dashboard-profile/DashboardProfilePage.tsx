"use client";

import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardProfileHero } from "@/components/dashboard-profile/DashboardProfileHero";
import { DashboardProfileSidebar } from "@/components/dashboard-profile/DashboardProfileSidebar";
import { DashboardProfileStats } from "@/components/dashboard-profile/DashboardProfileStats";
import { DashboardProfileTabs } from "@/components/dashboard-profile/DashboardProfileTabs";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import {
  fetchDashboardProfile,
  type DashboardProfileLoadResult,
  type DashboardUserProfile,
} from "@/components/dashboard-profile/dashboard-profile-data";
import { useLanguage } from "@/hooks/useLanguage";

export function DashboardProfilePage() {
  const { t } = useLanguage();
  const [profile, setProfile] = useState<DashboardUserProfile | null>(null);
  const [loadMeta, setLoadMeta] = useState<
    Pick<DashboardProfileLoadResult, "source" | "demoReason"> | null
  >(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const data = await fetchDashboardProfile();
        if (!cancelled) {
          setProfile(data.profile);
          setLoadMeta({ source: data.source, demoReason: data.demoReason });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading || !profile) {
    return <DashboardProfileSkeleton />;
  }

  const showDemoBanner = loadMeta?.source === "demo";

  return (
    <div className="space-y-6">
      {showDemoBanner && (
        <div className="flex gap-3 rounded-2xl border border-krishi-sun/40 bg-krishi-sun/10 px-4 py-3 dark:border-krishi-sun/30 dark:bg-krishi-sun/10">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-krishi-soil dark:text-krishi-sun" />
          <div className="min-w-0 text-sm">
            <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
              {loadMeta?.demoReason === "supabase_not_configured"
                ? t("dashboardProfile.demoSupabaseTitle")
                : loadMeta?.demoReason === "unauthorized"
                  ? t("dashboardProfile.demoLoginTitle")
                  : t("dashboardProfile.demoGenericTitle")}
            </p>
            <p className="mt-1 text-krishi-ink/70 dark:text-krishi-dark-text/70">
              {loadMeta?.demoReason === "supabase_not_configured"
                ? t("dashboardProfile.demoSupabaseDesc")
                : loadMeta?.demoReason === "unauthorized"
                  ? t("dashboardProfile.demoLoginDesc")
                  : t("dashboardProfile.demoGenericDesc")}
            </p>
            {loadMeta?.demoReason === "unauthorized" && (
              <Link
                href="/login"
                className="mt-2 inline-block font-medium text-krishi-leaf underline-offset-4 hover:underline dark:text-krishi-sprout"
              >
                {t("auth.loginLink")}
              </Link>
            )}
          </div>
        </div>
      )}

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-krishi-leaf dark:text-krishi-sprout">
          {t("dashboardProfile.badge")}
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
          {t("dashboardProfile.title")}
        </h1>
        <p className="mt-2 max-w-2xl text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {t("dashboardProfile.subtitle")}
        </p>
      </div>

      <DashboardProfileHero profile={profile} />
      <DashboardProfileStats profile={profile} />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px]">
        <DashboardProfileTabs profile={profile} />
        <DashboardProfileSidebar profile={profile} />
      </div>
    </div>
  );
}

function DashboardProfileSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-9 w-64" />
        <Skeleton className="h-5 w-96 max-w-full" />
      </div>
      <Skeleton className="h-56 w-full rounded-2xl" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28 rounded-2xl" />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Skeleton className="h-96 rounded-2xl" />
        <Skeleton className="h-96 rounded-2xl" />
      </div>
    </div>
  );
}
