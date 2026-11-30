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
      <section className="bg-krishi-mist/25 px-4 py-16 dark:bg-krishi-dark-surface/25 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-12 sm:mb-14">
            <LandingSectionHeader
              badge={t("featuresPage.benefitsBadge")}
              title={t("featuresPage.benefitsTitle")}
              subtitle={t("featuresPage.benefitsSubtitle")}
            />
          </ScrollReveal>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {featureBenefits.map(({ icon: Icon, titleKey, descKey }, i) => {
              const accent = benefitAccents[i] ?? "canopy";
              const styles = featureAccentStyles[accent];
              return (
                <ScrollReveal key={titleKey} delay={i * 70}>
                  <div className="h-full rounded-2xl border border-krishi-mist/70 bg-white/80 p-6 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_40px_-28px_rgba(27,77,62,0.3)] dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80 dark:hover:bg-krishi-dark-surface sm:p-7">
                    <div
                      className={cn(
                        "mb-4 flex h-11 w-11 items-center justify-center rounded-xl",
                        styles.icon
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text">
                      {t(titleKey)}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-krishi-ink/60 dark:text-krishi-dark-text/60">
                      {t(descKey)}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal className="mb-10 sm:mb-12">
            <LandingSectionHeader
              badge={t("featuresPage.compareBadge")}
              title={t("featuresPage.compareTitle")}
              subtitle={t("featuresPage.compareSubtitle")}
            />
          </ScrollReveal>

          <ScrollReveal>
            <div className="overflow-hidden rounded-2xl border border-krishi-mist/70 bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
              <div className="grid border-b border-krishi-mist/80 dark:border-krishi-dark-border sm:grid-cols-2">
                <div className="px-5 py-4 text-center sm:px-6 sm:py-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-krishi-danger">
                    {t("featuresPage.withoutTitle")}
                  </p>
                </div>
                <div className="border-t border-krishi-mist/60 px-5 py-4 text-center dark:border-krishi-dark-border sm:border-t-0 sm:border-l sm:px-6 sm:py-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-krishi-canopy dark:text-krishi-sprout">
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
                        "border-b border-krishi-mist/70 dark:border-krishi-dark-border"
                    )}
                  >
                    <div className="flex items-start gap-3 px-5 py-4 sm:border-r sm:border-krishi-mist/70 sm:px-6 sm:py-5 dark:sm:border-krishi-dark-border">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-krishi-danger/80" />
                      <span className="text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                        {t(withoutKey)}
                      </span>
                    </div>
                    <div className="flex items-start gap-3 border-t border-krishi-mist/50 px-5 py-4 dark:border-krishi-dark-border sm:border-t-0 sm:px-6 sm:py-5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf dark:text-krishi-sprout" />
                      <span className="text-sm font-medium leading-relaxed text-krishi-ink dark:text-krishi-dark-text">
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
