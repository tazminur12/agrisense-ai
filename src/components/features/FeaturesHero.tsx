"use client";

import Link from "next/link";
import { ArrowRight, Play, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { detailedFeatures } from "@/components/features/features-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import { featureAccentStyles } from "@/components/features/features-data";

export function FeaturesHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(244,185,66,0.18)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(63,140,95,0.12)_0%,transparent_45%)] dark:bg-[radial-gradient(ellipse_at_top_left,rgba(244,185,66,0.1)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(63,140,95,0.15)_0%,transparent_45%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <ScrollReveal>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/20 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-krishi-leaf backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/60 dark:text-krishi-sprout">
            <ShieldCheck className="h-3.5 w-3.5" />
            {t("featuresPage.heroBadge")}
          </span>

          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl lg:text-[3.2rem]">
            {t("featuresPage.heroTitle")}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
            {t("featuresPage.heroSubtitle")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              asChild
              className="h-12 gap-2 bg-krishi-canopy shadow-md hover:bg-krishi-leaf"
            >
              <Link href="/register">
                {t("featuresPage.heroCta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-12 gap-2">
              <Link href="/how-it-works">
                <Play className="h-4 w-4 fill-current" />
                {t("featuresPage.heroSecondary")}
              </Link>
            </Button>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="rounded-2xl border border-krishi-mist/80 bg-white/70 p-5 shadow-lg backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/70 sm:p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {t("featuresPage.modulesLabel")}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {detailedFeatures.map(({ id, icon: Icon, accent, navLabelKey }) => {
                const styles = featureAccentStyles[accent];
                return (
                  <a
                    key={id}
                    href={`#feature-${id}`}
                    className={cn(
                      "group flex items-center gap-3 rounded-xl border border-krishi-mist/70 bg-krishi-rice/50 p-3.5 transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50",
                      styles.border
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors",
                        styles.icon
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold leading-tight text-krishi-ink dark:text-krishi-dark-text">
                      {t(navLabelKey)}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
