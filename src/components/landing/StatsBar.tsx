"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

const stats = [
  {
    valueKey: "landing.statsFarmers" as const,
    labelKey: "landing.statsFarmersLabel" as const,
  },
  {
    valueKey: "landing.statsDetections" as const,
    labelKey: "landing.statsDetectionsLabel" as const,
  },
  {
    valueKey: "landing.statsDistricts" as const,
    labelKey: "landing.statsDistrictsLabel" as const,
  },
  {
    valueKey: "landing.statsAccuracy" as const,
    labelKey: "landing.statsAccuracyLabel" as const,
  },
];

export function StatsBar() {
  const { t } = useLanguage();

  return (
    <section className="relative z-10 px-4 pt-2 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="mb-5 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-krishi-ink/45 dark:text-krishi-dark-text/45">
            {t("landing.statsBarLabel")}
          </p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 border-y border-krishi-mist/80 py-8 dark:border-krishi-dark-border sm:grid-cols-4 sm:gap-0 sm:py-10">
            {stats.map(({ valueKey, labelKey }, index) => (
              <div
                key={valueKey}
                className={cn(
                  "px-2 text-center sm:px-4",
                  index > 0 &&
                    "sm:border-l sm:border-krishi-mist/80 dark:sm:border-krishi-dark-border"
                )}
              >
                <p className="font-data text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-sprout sm:text-4xl">
                  {t(valueKey)}
                </p>
                <p className="mt-2 text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                  {t(labelKey)}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
