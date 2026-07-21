"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { featureItems } from "@/components/landing/landing-data";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function FeaturesGrid() {
  const { t } = useLanguage();

  return (
    <section
      id="features"
      className="scroll-mt-24 bg-linear-to-b from-krishi-mist/25 via-transparent to-transparent px-4 py-16 dark:from-krishi-dark-surface/30 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-12">
          <LandingSectionHeader
            badge={t("landing.featuresBadge")}
            title={t("landing.featuresTitle")}
            subtitle={t("landing.featuresSubtitle")}
          />
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featureItems.map(({ icon: Icon, titleKey, descKey }, i) => (
            <ScrollReveal
              key={titleKey}
              delay={i * 80}
              className={cn(i === 0 && "sm:col-span-2 lg:col-span-1 lg:row-span-1")}
            >
              <article
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-krishi-leaf/35 hover:shadow-xl hover:shadow-krishi-canopy/10 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:hover:shadow-krishi-leaf/5",
                  i === 0 && "lg:p-7"
                )}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-krishi-canopy via-krishi-leaf to-krishi-sprout opacity-0 transition-opacity group-hover:opacity-100"
                />
                {i === 0 && (
                  <span className="mb-4 inline-flex w-fit rounded-full bg-krishi-canopy/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                    {t("landing.featuredLabel")}
                  </span>
                )}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/10 text-krishi-canopy transition-all group-hover:from-krishi-canopy group-hover:via-krishi-leaf group-hover:to-krishi-canopy group-hover:text-white dark:text-krishi-sprout">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {t(titleKey)}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                  {t(descKey)}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-12 flex justify-center">
          <Button
            variant="outline"
            size="lg"
            asChild
            className="h-12 gap-2 border-krishi-mist bg-white/80 px-6 backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80"
          >
            <Link href="/features">
              {t("landing.seeAllFeatures")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
}
