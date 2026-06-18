"use client";

import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { processStepsDetailed } from "@/components/how-it-works/how-it-works-data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function ProcessSteps() {
  const { t } = useLanguage();

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text">
            {t("howItWorksPage.processTitle")}
          </h2>
          <p className="mt-4 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("howItWorksPage.processSubtitle")}
          </p>
        </ScrollReveal>

        <div className="relative space-y-8">
          {/* Vertical timeline line — desktop */}
          <div
            aria-hidden
            className="absolute bottom-0 left-8 top-0 hidden w-px bg-krishi-leaf/30 md:block"
          />

          {processStepsDetailed.map(
            ({ step, icon: Icon, titleKey, longDescKey, detailKeys }, i) => (
              <ScrollReveal key={titleKey} delay={i * 100}>
                <article
                  className={cn(
                    "relative rounded-xl border border-krishi-mist bg-white p-6 dark:border-krishi-dark-border dark:bg-krishi-dark-surface md:ml-16 md:p-8",
                    "transition-shadow hover:shadow-md"
                  )}
                >
                  <div className="absolute -left-16 top-8 hidden md:flex">
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-krishi-leaf bg-krishi-rice dark:bg-krishi-dark-bg">
                      <Icon className="h-6 w-6 text-krishi-canopy dark:text-krishi-sprout" />
                      <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-krishi-canopy text-xs font-bold text-white">
                        {step}
                      </span>
                    </div>
                  </div>

                  <div className="mb-4 flex items-center gap-3 md:hidden">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-krishi-leaf bg-krishi-mist/50 dark:bg-krishi-dark-surface">
                      <Icon className="h-5 w-5 text-krishi-canopy dark:text-krishi-sprout" />
                    </div>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-krishi-canopy text-xs font-bold text-white">
                      {step}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text">
                    {t(titleKey)}
                  </h3>
                  <p className="mt-3 leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
                    {t(longDescKey)}
                  </p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-3">
                    {detailKeys.map((key) => (
                      <li
                        key={key}
                        className="flex items-start gap-2 text-sm text-krishi-ink/75 dark:text-krishi-dark-text/75"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf" />
                        {t(key)}
                      </li>
                    ))}
                  </ul>
                </article>
              </ScrollReveal>
            )
          )}
        </div>
      </div>
    </section>
  );
}
