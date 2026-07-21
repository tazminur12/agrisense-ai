"use client";

import Link from "next/link";
import { ArrowRight, BadgePercent, Calculator, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { trustPills } from "@/components/pricing/pricing-data";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function PricingHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 pb-4 pt-10 sm:px-6 sm:pb-8 sm:pt-14 lg:pt-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(244,185,66,0.2)_0%,transparent_45%),radial-gradient(ellipse_at_80%_100%,rgba(27,77,62,0.12)_0%,transparent_50%)] dark:bg-[radial-gradient(ellipse_at_20%_0%,rgba(244,185,66,0.1)_0%,transparent_45%),radial-gradient(ellipse_at_80%_100%,rgba(63,140,95,0.15)_0%,transparent_50%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-8 h-64 w-64 rounded-full bg-krishi-sun/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-krishi-leaf/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/25 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-krishi-leaf shadow-sm backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/80 dark:text-krishi-sprout">
            <Sparkles className="h-3.5 w-3.5" />
            {t("pricingPage.heroBadge")}
          </span>

          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl lg:text-[3.4rem]">
            {t("pricingPage.title")}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("pricingPage.subtitle")}
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              asChild
              className="h-12 gap-2 bg-krishi-canopy px-8 shadow-lg shadow-krishi-canopy/20 hover:bg-krishi-leaf"
            >
              <Link href="#plans">
                {t("pricingPage.heroCta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-12 gap-2 border-krishi-mist bg-white/70 px-6 backdrop-blur-sm">
              <Link href="/roi-calculator">
                <Calculator className="h-4 w-4 text-krishi-leaf" />
                {t("pricingPage.heroRoi")}
              </Link>
            </Button>
          </div>

          <p className="mt-4 text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
            <Link
              href="#compare"
              className="font-medium text-krishi-leaf underline-offset-4 transition-colors hover:text-krishi-canopy hover:underline dark:text-krishi-sprout"
            >
              {t("pricingPage.heroCompare")}
            </Link>
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {trustPills.map(({ icon: Icon, key }) => (
              <span
                key={key}
                className="inline-flex items-center gap-2 rounded-full border border-krishi-mist/90 bg-white/90 px-3.5 py-2 text-sm font-medium text-krishi-ink/80 shadow-sm backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/90 dark:text-krishi-dark-text/80"
              >
                <Icon className="h-4 w-4 shrink-0 text-krishi-leaf dark:text-krishi-sprout" />
                {t(key)}
              </span>
            ))}
          </div>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-krishi-sun/35 bg-linear-to-r from-krishi-sun/15 to-krishi-sun/5 px-5 py-2.5 text-sm font-semibold text-krishi-soil shadow-sm dark:text-krishi-sun">
            <BadgePercent className="h-4 w-4" />
            {t("pricingPage.heroSavings")}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

