"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { pricingStats } from "@/components/pricing/pricing-data";
import { useLanguage } from "@/hooks/useLanguage";

export function PricingQuickStats() {
  const { t } = useLanguage();

  return (
    <section className="px-4 pb-6 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            <div className="grid sm:grid-cols-3 sm:divide-x sm:divide-krishi-mist/80 dark:sm:divide-krishi-dark-border">
              {pricingStats.map(({ icon: Icon, valueKey, labelKey }, index) => (
                <div
                  key={labelKey}
                  className="group relative flex items-center gap-4 px-6 py-6 transition-colors hover:bg-krishi-mist/25 dark:hover:bg-krishi-dark-border/20 sm:flex-col sm:justify-center sm:px-8 sm:py-8 sm:text-center"
                >
                  {index > 0 ? (
                    <span className="absolute left-0 top-6 hidden h-[calc(100%-3rem)] w-px bg-krishi-mist dark:bg-krishi-dark-border sm:hidden" />
                  ) : null}
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/15 text-krishi-canopy shadow-sm transition-transform group-hover:scale-105 dark:text-krishi-sprout">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-data text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-sprout sm:text-4xl">
                      {t(valueKey)}
                    </p>
                    <p className="mt-1 text-sm font-medium text-krishi-ink/55 dark:text-krishi-dark-text/55">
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

