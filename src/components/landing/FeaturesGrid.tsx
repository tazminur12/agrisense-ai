"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { featureItems } from "@/components/landing/landing-data";
import { useLanguage } from "@/hooks/useLanguage";

export function FeaturesGrid() {
  const { t } = useLanguage();

  return (
    <section id="features" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-4xl">
            {t("landing.featuresTitle")}
          </h2>
          <p className="mt-4 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("landing.featuresSubtitle")}
          </p>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featureItems.map(({ icon: Icon, titleKey, descKey }, i) => (
            <ScrollReveal key={titleKey} delay={i * 80}>
              <article className="group flex h-full flex-col rounded-xl border border-krishi-mist bg-white p-6 transition-all hover:-translate-y-1 hover:border-krishi-leaf/30 hover:shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:hover:border-krishi-leaf/30">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy transition-colors group-hover:bg-krishi-canopy group-hover:text-white dark:bg-krishi-leaf/15 dark:text-krishi-sprout dark:group-hover:bg-krishi-leaf dark:group-hover:text-krishi-dark-bg">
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
      </div>
    </section>
  );
}
