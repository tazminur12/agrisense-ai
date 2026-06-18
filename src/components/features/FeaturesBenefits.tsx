"use client";

import { Check, X } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import {
  comparisonItems,
  featureBenefits,
  featureAccentStyles,
} from "@/components/features/features-data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

const benefitAccents = ["canopy", "leaf", "sun", "sprout"] as const;

export function FeaturesBenefits() {
  const { t } = useLanguage();

  return (
    <>
      <section className="bg-linear-to-b from-krishi-mist/40 via-transparent to-transparent px-4 py-16 dark:from-krishi-dark-surface/40 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-12">
            <LandingSectionHeader
              badge={t("featuresPage.benefitsBadge")}
              title={t("featuresPage.benefitsTitle")}
              subtitle={t("featuresPage.benefitsSubtitle")}
            />
          </ScrollReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featureBenefits.map(({ icon: Icon, titleKey, descKey }, i) => {
              const accent = benefitAccents[i] ?? "canopy";
              const styles = featureAccentStyles[accent];
              return (
                <ScrollReveal key={titleKey} delay={i * 80}>
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                    <div
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-linear-to-br opacity-50",
                        styles.glow
                      )}
                    />
                    <div
                      className={cn(
                        "relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-colors",
                        styles.icon
                      )}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="relative font-semibold text-krishi-ink dark:text-krishi-dark-text">
                      {t(titleKey)}
                    </h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                      {t(descKey)}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-10">
            <LandingSectionHeader
              badge={t("featuresPage.compareBadge")}
              title={t("featuresPage.compareTitle")}
              subtitle={t("featuresPage.compareSubtitle")}
            />
          </ScrollReveal>

          <ScrollReveal>
            <div className="overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
              <div className="grid border-b border-krishi-mist dark:border-krishi-dark-border sm:grid-cols-2">
                <div className="bg-krishi-danger/5 px-6 py-4 text-center sm:py-5">
                  <p className="text-sm font-semibold uppercase tracking-wider text-krishi-danger">
                    {t("featuresPage.withoutTitle")}
                  </p>
                </div>
                <div className="bg-krishi-sprout/10 px-6 py-4 text-center sm:py-5">
                  <p className="text-sm font-semibold uppercase tracking-wider text-krishi-canopy dark:text-krishi-sprout">
                    {t("featuresPage.withTitle")}
                  </p>
                </div>
              </div>

              <ul>
                {comparisonItems.map(({ withoutKey, withKey }, i) => (
                  <li
                    key={withoutKey}
                    className={cn(
                      "grid sm:grid-cols-2",
                      i < comparisonItems.length - 1 &&
                        "border-b border-krishi-mist dark:border-krishi-dark-border"
                    )}
                  >
                    <div className="flex items-start gap-3 border-b border-krishi-mist/60 px-6 py-4 sm:border-b-0 sm:border-r sm:py-5 dark:border-krishi-dark-border">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-krishi-danger" />
                      <span className="text-sm text-krishi-ink/75 dark:text-krishi-dark-text/75">
                        {t(withoutKey)}
                      </span>
                    </div>
                    <div className="flex items-start gap-3 px-6 py-4 sm:py-5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf dark:text-krishi-sprout" />
                      <span className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                        {t(withKey)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
