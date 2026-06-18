"use client";

import Link from "next/link";
import { ArrowRight, BadgePercent, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { trustPills } from "@/components/pricing/pricing-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function PricingHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 pb-6 pt-10 sm:px-6 sm:pb-10 sm:pt-14">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(244,185,66,0.18)_0%,transparent_52%),radial-gradient(ellipse_at_bottom_right,rgba(27,77,62,0.1)_0%,transparent_48%)] dark:bg-[radial-gradient(ellipse_at_top_left,rgba(244,185,66,0.1)_0%,transparent_52%),radial-gradient(ellipse_at_bottom_right,rgba(63,140,95,0.14)_0%,transparent_48%)]"
      />

      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-krishi-leaf backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/70 dark:text-krishi-sprout">
            <Sparkles className="h-3.5 w-3.5" />
            {t("pricingPage.heroBadge")}
          </span>

          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl lg:text-[3.25rem]">
            {t("pricingPage.title")}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
            {t("pricingPage.subtitle")}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              asChild
              className="h-12 w-full gap-2 bg-krishi-canopy shadow-md hover:bg-krishi-leaf sm:w-auto"
            >
              <Link href="#plans">
                {t("pricingPage.heroCta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="h-12 w-full gap-2 sm:w-auto"
            >
              <Link href="#compare">{t("pricingPage.heroCompare")}</Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {trustPills.map(({ icon: Icon, key }) => (
              <span
                key={key}
                className="inline-flex items-center gap-2 rounded-full border border-krishi-mist bg-white/80 px-3.5 py-2 text-sm font-medium text-krishi-ink/80 shadow-sm backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80 dark:text-krishi-dark-text/80"
              >
                <Icon className="h-4 w-4 shrink-0 text-krishi-leaf dark:text-krishi-sprout" />
                {t(key)}
              </span>
            ))}
          </div>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-krishi-sun/30 bg-krishi-sun/10 px-4 py-2 text-sm font-semibold text-krishi-soil dark:text-krishi-sun">
            <BadgePercent className="h-4 w-4" />
            {t("pricingPage.heroSavings")}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
