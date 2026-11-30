"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { journeySteps } from "@/components/how-it-works/how-it-works-data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function PlatformJourney() {
  const { lang, t } = useLanguage();

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-12 sm:mb-14">
          <LandingSectionHeader
            badge={t("howItWorksPage.journeyBadge")}
            title={t("howItWorksPage.journeyTitle")}
            subtitle={t("howItWorksPage.journeySubtitle")}
          />
        </ScrollReveal>

        <div className="relative">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-8 hidden h-px bg-linear-to-r from-transparent via-krishi-leaf/30 to-transparent lg:block"
          />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {journeySteps.map(
              ({ step, icon: Icon, titleKey, descKey, durationKey }, i) => (
                <ScrollReveal key={titleKey} delay={i * 70}>
                  <div className="relative flex h-full flex-col">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-krishi-mist bg-white font-data text-sm font-bold text-krishi-canopy shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-sprout">
                        {step}
                      </span>
                      <span className="text-xs font-medium text-krishi-ink/45 dark:text-krishi-dark-text/45">
                        {t(durationKey)}
                      </span>
                    </div>

                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/8 text-krishi-canopy dark:bg-krishi-leaf/10 dark:text-krishi-sprout">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3
                      className={cn(
                        "text-base font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text",
                        lang === "bn" ? "font-display-bn" : undefined
                      )}
                    >
                      {t(titleKey)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-krishi-ink/60 dark:text-krishi-dark-text/60">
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
