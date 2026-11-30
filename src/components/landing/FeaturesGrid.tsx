"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { featureItems } from "@/components/landing/landing-data";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function FeaturesGrid() {
  const { t } = useLanguage();

  return (
    <section
      id="features"
      className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-12 sm:mb-16">
          <LandingSectionHeader
            badge={t("landing.featuresBadge")}
            title={t("landing.featuresTitle")}
            subtitle={t("landing.featuresSubtitle")}
          />
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {featureItems.map(({ icon: Icon, titleKey, descKey }, i) => (
            <ScrollReveal key={titleKey} delay={i * 70}>
              <article className="group relative flex h-full flex-col rounded-2xl border border-krishi-mist/70 bg-white/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-krishi-leaf/30 hover:bg-white hover:shadow-[0_24px_48px_-28px_rgba(27,77,62,0.35)] dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80 dark:hover:bg-krishi-dark-surface sm:p-7">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-krishi-canopy/[0.08] text-krishi-canopy transition-colors group-hover:bg-krishi-canopy group-hover:text-white dark:bg-krishi-leaf/15 dark:text-krishi-sprout dark:group-hover:bg-krishi-leaf">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text">
                  {t(titleKey)}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-krishi-ink/60 dark:text-krishi-dark-text/60">
                  {t(descKey)}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-10 flex justify-center sm:mt-12">
          <Button
            variant="outline"
            size="lg"
            asChild
            className="h-12 min-h-12 gap-2 border-krishi-mist bg-transparent px-6 dark:border-krishi-dark-border"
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
