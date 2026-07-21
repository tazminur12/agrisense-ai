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
    <section className="relative px-4 pb-6 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white/85 shadow-lg shadow-krishi-canopy/5 backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/85">
            <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-rice via-white to-krishi-rice px-5 py-3 text-center dark:border-krishi-dark-border dark:from-krishi-dark-bg dark:via-krishi-dark-surface dark:to-krishi-dark-bg">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("landing.statsBarLabel")}
              </p>
            </div>
            <div className="grid gap-0 sm:grid-cols-3 sm:divide-x sm:divide-krishi-mist/80 dark:sm:divide-krishi-dark-border">
              {stats.map(({ icon: Icon, valueKey, labelKey }) => (
                <div
                  key={valueKey}
                  className="flex items-center gap-4 px-5 py-5 sm:justify-center sm:px-8 sm:py-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/10 text-krishi-canopy dark:text-krishi-sprout">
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
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
