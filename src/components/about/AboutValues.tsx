"use client";

import { aboutValues } from "@/components/about/about-data";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { useLanguage } from "@/hooks/useLanguage";

export function AboutValues() {
  const { t } = useLanguage();

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-12">
          <LandingSectionHeader
            badge={t("aboutPage.valuesBadge")}
            title={t("aboutPage.valuesTitle")}
            subtitle={t("aboutPage.valuesSubtitle")}
          />
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {aboutValues.map(({ icon: Icon, titleKey, descKey }, i) => (
            <ScrollReveal key={titleKey} delay={i * 70}>
              <div className="group flex h-full gap-4 rounded-2xl border border-krishi-mist/80 bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-7">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/10 text-krishi-canopy transition-transform group-hover:scale-105 dark:text-krishi-sprout">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-krishi-ink dark:text-krishi-dark-text">
                    {t(titleKey)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65 sm:text-base">
                    {t(descKey)}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
