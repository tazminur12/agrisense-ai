"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { pricingPlans } from "@/components/landing/landing-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function PricingPreviewSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-krishi-mist/35 via-krishi-mist/25 to-krishi-rice px-4 py-16 dark:from-krishi-dark-surface/30 dark:via-krishi-dark-surface/20 dark:to-krishi-dark-bg sm:px-6 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_50%_0%,rgba(244,185,66,0.08)_0%,transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal className="mb-12">
          <LandingSectionHeader
            badge={t("landing.pricingBadge")}
            title={t("landing.pricingTitle")}
            subtitle={t("landing.pricingSubtitle")}
          />
        </ScrollReveal>

        <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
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
                    "relative flex h-full flex-col rounded-2xl border bg-white p-6 transition-all dark:bg-krishi-dark-surface",
                    highlighted
                      ? "z-10 scale-[1.02] border-krishi-canopy shadow-2xl shadow-krishi-canopy/15 ring-1 ring-krishi-canopy/20 dark:border-krishi-leaf dark:shadow-krishi-leaf/10 dark:ring-krishi-leaf/20 lg:-my-2 lg:py-8"
                      : "border-krishi-mist/80 hover:-translate-y-1 hover:shadow-lg dark:border-krishi-dark-border"
                  )}
                >
                  {highlighted ? (
                    <>
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 top-0 h-28 rounded-t-2xl bg-linear-to-b from-krishi-canopy/10 to-transparent dark:from-krishi-leaf/10"
                      />
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-linear-to-r from-krishi-canopy to-krishi-leaf px-3.5 py-1 text-xs font-semibold text-white shadow-md">
                        {t("landing.mostPopular")}
                      </span>
                    </>
                  ) : null}

                  <div className="relative">
                    <h3 className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
                      {t(nameKey)}
                    </h3>
                    <div className="mt-3 flex items-baseline gap-1">
                      {!isCustom && (
                        <span className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                          ৳
                        </span>
                      )}
                      <span className="font-data text-4xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-sprout">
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
                  </div>

                  <ul className="relative mt-6 flex-1 space-y-3">
                    {featureKeys.map((featureKey) => (
                      <li
                        key={featureKey}
                        className="flex items-start gap-2.5 text-sm text-krishi-ink/80 dark:text-krishi-dark-text/80"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf dark:text-krishi-sprout" />
                        {t(featureKey)}
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={cn(
                      "relative mt-6 h-11 w-full",
                      highlighted && "bg-krishi-canopy shadow-md hover:bg-krishi-leaf"
                    )}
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

        <ScrollReveal className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-krishi-leaf transition-colors hover:text-krishi-canopy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:text-krishi-sprout dark:hover:text-krishi-sprout/80"
          >
            {t("landing.comparePlans")}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <span className="hidden text-krishi-ink/30 sm:inline dark:text-krishi-dark-text/30">·</span>
          <Link
            href="/roi-calculator"
            className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-krishi-leaf transition-colors hover:text-krishi-canopy dark:text-krishi-sprout"
          >
            {t("landing.pricingRoiLink")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
