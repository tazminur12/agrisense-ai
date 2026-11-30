"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";

const stats = [
  {
    valueKey: "featuresPage.statsFarmers" as const,
    labelKey: "featuresPage.statsFarmersLabel" as const,
  },
  {
    valueKey: "featuresPage.statsDetections" as const,
    labelKey: "featuresPage.statsDetectionsLabel" as const,
  },
  {
    valueKey: "featuresPage.statsDistricts" as const,
    labelKey: "featuresPage.statsDistrictsLabel" as const,
  },
];

export function StatsBar() {
  const { t } = useLanguage();

  return (
    <section className="relative z-10 -mt-6 px-4 sm:-mt-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-krishi-mist/70 bg-white/90 shadow-[0_20px_50px_-28px_rgba(27,77,62,0.35)] backdrop-blur-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface/90 sm:grid-cols-3">
            {stats.map(({ valueKey, labelKey }, index) => (
              <div
                key={valueKey}
                className="relative px-6 py-6 text-center sm:px-8 sm:py-8"
              >
                {index > 0 ? (
                  <div
                    aria-hidden
                    className="absolute inset-x-8 top-0 h-px bg-krishi-mist/80 dark:bg-krishi-dark-border sm:inset-y-8 sm:left-0 sm:right-auto sm:h-auto sm:w-px sm:inset-x-auto"
                  />
                ) : null}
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
