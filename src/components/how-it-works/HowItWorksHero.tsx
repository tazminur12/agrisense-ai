"use client";

import Link from "next/link";
import { ArrowRight, Clock, Play, Route } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { processStepsDetailed } from "@/components/how-it-works/how-it-works-data";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function HowItWorksHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 pb-8 pt-10 sm:px-6 sm:pb-12 sm:pt-14">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(244,185,66,0.16)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(63,140,95,0.12)_0%,transparent_45%)] dark:bg-[radial-gradient(ellipse_at_top_left,rgba(244,185,66,0.08)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(63,140,95,0.14)_0%,transparent_45%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/20 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-krishi-leaf backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/60 dark:text-krishi-sprout">
            <Route className="h-3.5 w-3.5" />
            {t("howItWorksPage.heroBadge")}
          </span>

          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl lg:text-[3.2rem]">
            {t("howItWorksPage.heroTitle")}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
            {t("howItWorksPage.heroSubtitle")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              asChild
              className="h-12 gap-2 bg-krishi-canopy shadow-md hover:bg-krishi-leaf"
            >
              <Link href="/register">
                {t("howItWorksPage.heroCta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-12 gap-2">
              <Link href="#demo">
                <Play className="h-4 w-4 fill-current" />
                {t("howItWorksPage.heroWatch")}
              </Link>
            </Button>
          </div>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-krishi-mist bg-white/70 px-4 py-2.5 text-sm font-medium text-krishi-ink/80 shadow-sm backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/70 dark:text-krishi-dark-text/80">
            <Clock className="h-4 w-4 text-krishi-leaf dark:text-krishi-sprout" />
            {t("howItWorksPage.heroTimeBadge")}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="rounded-2xl border border-krishi-mist/80 bg-white/75 p-6 shadow-lg backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/75">
            <p className="mb-5 text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {t("howItWorksPage.heroFlowLabel")}
            </p>
            <ol className="space-y-4">
              {processStepsDetailed.map(
                ({ step, icon: Icon, titleKey, descKey }, i) => (
                  <li key={step} className="relative flex gap-4">
                    {i < processStepsDetailed.length - 1 ? (
                      <span
                        aria-hidden
                        className="absolute left-5 top-12 h-[calc(100%-0.5rem)] w-px bg-krishi-leaf/25"
                      />
                    ) : null}
                    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/10 font-data text-sm font-bold text-krishi-canopy dark:text-krishi-sprout">
                      {step}
                    </span>
                    <div className="min-w-0 pb-1">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-krishi-leaf dark:text-krishi-sprout" />
                        <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                          {t(titleKey)}
                        </p>
                      </div>
                      <p className="mt-1 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                        {t(descKey)}
                      </p>
                    </div>
                  </li>
                )
              )}
            </ol>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
