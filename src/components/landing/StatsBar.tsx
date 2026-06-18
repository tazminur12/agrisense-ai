"use client";

import { MapPin, ScanLine, Users } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";

const stats = [
  {
    icon: Users,
    valueKey: "featuresPage.statsFarmers" as const,
    labelKey: "featuresPage.statsFarmersLabel" as const,
  },
  {
    icon: ScanLine,
    valueKey: "featuresPage.statsDetections" as const,
    labelKey: "featuresPage.statsDetectionsLabel" as const,
  },
  {
    icon: MapPin,
    valueKey: "featuresPage.statsDistricts" as const,
    labelKey: "featuresPage.statsDistrictsLabel" as const,
  },
];

export function StatsBar() {
  const { t } = useLanguage();

  return (
    <section className="relative px-4 pb-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="grid gap-4 rounded-2xl border border-krishi-mist/80 bg-white/70 p-5 shadow-sm backdrop-blur-sm sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-krishi-mist/80 sm:p-0 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/60 dark:sm:divide-krishi-dark-border">
            {stats.map(({ icon: Icon, valueKey, labelKey }, i) => (
              <div
                key={valueKey}
                className="flex items-center gap-4 px-2 sm:justify-center sm:px-8 sm:py-6"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/10 text-krishi-canopy dark:from-krishi-canopy/20 dark:via-krishi-leaf/20 dark:to-krishi-sprout/15 dark:text-krishi-sprout">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-data text-2xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-sprout sm:text-3xl">
                    {t(valueKey)}
                  </p>
                  <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                    {t(labelKey)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
