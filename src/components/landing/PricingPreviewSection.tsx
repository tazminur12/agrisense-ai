"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { pricingPlans } from "@/components/landing/landing-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function PricingPreviewSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-krishi-mist/30 px-4 py-16 dark:bg-krishi-dark-surface/30 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-4xl">
            {t("landing.pricingTitle")}
          </h2>
          <p className="mt-4 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("landing.pricingSubtitle")}
          </p>
        </ScrollReveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {pricingPlans.map(
            (
              {
                nameKey,
                priceKey,
                descKey,
                featureKeys,
                ctaKey,
                href,
                highlighted,
                isCustom,
              },
              i
            ) => (
              <ScrollReveal key={nameKey} delay={i * 100}>
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-xl border bg-white p-6 dark:bg-krishi-dark-surface",
                    highlighted
                      ? "border-krishi-canopy shadow-lg ring-2 ring-krishi-canopy/20 dark:border-krishi-leaf dark:ring-krishi-leaf/20"
                      : "border-krishi-mist dark:border-krishi-dark-border"
                  )}
                >
                  {highlighted && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-krishi-canopy px-3 py-0.5 text-xs font-medium text-white dark:bg-krishi-leaf dark:text-krishi-dark-bg">
                      {t("landing.mostPopular")}
                    </span>
                  )}

                  <h3 className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
                    {t(nameKey)}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    {!isCustom && (
                      <span className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        ৳
                      </span>
                    )}
                    <span className="text-4xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-sprout">
                      {t(priceKey)}
                    </span>
                    {!isCustom && (
                      <span className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {t("landing.perMonth")}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                    {t(descKey)}
                  </p>

                  <ul className="mt-6 flex-1 space-y-3">
                    {featureKeys.map((featureKey) => (
                      <li
                        key={featureKey}
                        className="flex items-start gap-2 text-sm text-krishi-ink/80 dark:text-krishi-dark-text/80"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf" />
                        {t(featureKey)}
                      </li>
                    ))}
                  </ul>

                  <Button
                    className="mt-6 w-full"
                    variant={highlighted ? "default" : "outline"}
                    asChild
                  >
                    <Link href={href}>{t(ctaKey)}</Link>
                  </Button>
                </div>
              </ScrollReveal>
            )
          )}
        </div>

        <ScrollReveal className="mt-10 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-krishi-leaf transition-colors hover:text-krishi-canopy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-lg dark:text-krishi-sprout dark:hover:text-krishi-sprout/80"
          >
            {t("landing.seeAllFeatures")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
