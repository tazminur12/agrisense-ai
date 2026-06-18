"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { journeySteps } from "@/components/how-it-works/how-it-works-data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function PlatformJourney() {
  const { t } = useLanguage();

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-12">
          <LandingSectionHeader
            badge={t("howItWorksPage.journeyBadge")}
            title={t("howItWorksPage.journeyTitle")}
            subtitle={t("howItWorksPage.journeySubtitle")}
          />
        </ScrollReveal>

        <div className="relative">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-[4.5rem] hidden h-px bg-linear-to-r from-transparent via-krishi-leaf/35 to-transparent lg:block"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {journeySteps.map(
              ({ step, icon: Icon, titleKey, descKey, durationKey }, i) => (
                <ScrollReveal key={titleKey} delay={i * 80}>
                  <div className="group relative flex h-full flex-col rounded-2xl border border-krishi-mist/80 bg-white p-6 transition-all hover:-translate-y-1 hover:border-krishi-leaf/35 hover:shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:hover:border-krishi-leaf/35">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="font-data text-sm font-bold text-krishi-leaf/70 dark:text-krishi-sprout/70">
                        {step}
                      </span>
                      <span className="rounded-full border border-krishi-mist bg-krishi-mist/40 px-2.5 py-0.5 text-[11px] font-semibold text-krishi-ink/60 dark:border-krishi-dark-border dark:bg-krishi-dark-border/40 dark:text-krishi-dark-text/60">
                        {t(durationKey)}
                      </span>
                    </div>

                    <div
                      className={cn(
                        "mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/10 text-krishi-canopy transition-transform group-hover:scale-105 dark:text-krishi-sprout"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                      {t(titleKey)}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                      {t(descKey)}
                    </p>
                  </div>
                </ScrollReveal>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
