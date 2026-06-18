"use client";

import { contactStats } from "@/components/contact/contact-data";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";

export function ContactStats() {
  const { t } = useLanguage();

  return (
    <section className="px-4 pb-6 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="grid gap-4 rounded-2xl border border-krishi-mist/80 bg-linear-to-r from-krishi-canopy/[0.04] via-white/80 to-krishi-leaf/[0.06] p-5 shadow-sm backdrop-blur-sm sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-krishi-mist/80 sm:p-0 dark:border-krishi-dark-border dark:from-krishi-canopy/10 dark:via-krishi-dark-surface/60 dark:to-krishi-leaf/8 dark:sm:divide-krishi-dark-border">
            {contactStats.map(({ icon: Icon, valueKey, labelKey }) => (
              <div
                key={labelKey}
                className="flex items-center gap-4 px-2 sm:justify-center sm:px-8 sm:py-7"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/10 text-krishi-canopy dark:text-krishi-sprout">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 text-left sm:text-center">
                  <p className="font-data text-2xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-sprout sm:text-3xl">
                    {t(valueKey)}
                  </p>
                  <p className="text-sm font-medium text-krishi-ink/60 dark:text-krishi-dark-text/60">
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
