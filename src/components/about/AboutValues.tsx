"use client";

import { aboutValues } from "@/components/about/about-data";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";

export function AboutValues() {
  const { t } = useLanguage();

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text">
            {t("aboutPage.valuesTitle")}
          </h2>
          <p className="mt-4 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("aboutPage.valuesSubtitle")}
          </p>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {aboutValues.map(({ icon: Icon, titleKey, descKey }, i) => (
            <ScrollReveal key={titleKey} delay={i * 70}>
              <div className="flex gap-4 rounded-xl border border-krishi-mist bg-krishi-rice/50 p-6 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-krishi-mist/80 text-krishi-canopy dark:bg-krishi-dark-border dark:text-krishi-sprout">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <div>
                  <h3 className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                    {t(titleKey)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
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
