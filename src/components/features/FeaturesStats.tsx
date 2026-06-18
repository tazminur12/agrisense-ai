"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import {
  featureBenefits,
  featureStats,
} from "@/components/features/features-data";
import { useLanguage } from "@/hooks/useLanguage";

export function FeaturesStats() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-krishi-mist bg-krishi-mist/30 px-4 py-12 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/40 sm:px-6 sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">
        {featureStats.map(({ valueKey, labelKey }, i) => (
          <ScrollReveal key={labelKey} delay={i * 100} className="text-center">
            <p className="font-mono text-4xl font-bold text-krishi-canopy dark:text-krishi-sprout">
              {t(valueKey)}
            </p>
            <p className="mt-2 text-sm font-medium text-krishi-ink/65 dark:text-krishi-dark-text/65">
              {t(labelKey)}
            </p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export function FeaturesBenefits() {
  const { t } = useLanguage();

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text">
            {t("featuresPage.benefitsTitle")}
          </h2>
          <p className="mt-4 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("featuresPage.benefitsSubtitle")}
          </p>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featureBenefits.map(({ titleKey, descKey }, i) => (
            <ScrollReveal key={titleKey} delay={i * 80}>
              <div className="rounded-xl border border-krishi-mist bg-white p-6 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                <h3 className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {t(titleKey)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                  {t(descKey)}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
