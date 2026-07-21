"use client";

import {
  Microscope,
  Sprout,
  Star,
  Store,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { DashboardUserProfile } from "@/components/dashboard-profile/dashboard-profile-data";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";

interface DashboardProfileStatsProps {
  profile: DashboardUserProfile;
}

export function DashboardProfileStats({ profile }: DashboardProfileStatsProps) {
  const { lang, t } = useLanguage();
  const { stats } = profile;

  const items: {
    icon: LucideIcon;
    value: string;
    label: string;
    accent: string;
  }[] = [
    {
      icon: Sprout,
      value: formatNumber(stats.farms, lang),
      label: t("dashboardProfile.statFarms"),
      accent: "from-krishi-canopy/10 to-krishi-leaf/15",
    },
    {
      icon: Microscope,
      value: formatNumber(stats.diseaseScans, lang),
      label: t("dashboardProfile.statScans"),
      accent: "from-krishi-leaf/10 to-krishi-sprout/15",
    },
    {
      icon: Store,
      value: formatNumber(stats.activeListings, lang),
      label: t("dashboardProfile.statListings"),
      accent: "from-krishi-sun/15 to-krishi-soil/10",
    },
    {
      icon: Star,
      value: formatNumber(stats.rating, lang),
      label: t("dashboardProfile.statRating"),
      accent: "from-krishi-sun/20 to-krishi-sprout/10",
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {items.map(({ icon: Icon, value, label, accent }) => (
        <div
          key={label}
          className="rounded-2xl border border-krishi-mist/80 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
        >
          <div
            className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br ${accent} text-krishi-canopy dark:text-krishi-sprout`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <p className="font-data text-2xl font-bold text-krishi-canopy dark:text-krishi-sprout">
            {value}
          </p>
          <p className="mt-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {label}
          </p>
        </div>
      ))}
    </section>
  );
}
