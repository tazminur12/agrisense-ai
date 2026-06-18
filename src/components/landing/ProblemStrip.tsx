"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { problemItems } from "@/components/landing/landing-data";
import { useLanguage } from "@/hooks/useLanguage";

export function ProblemStrip() {
  const { t } = useLanguage();

  return (
    <section className="relative px-4 pb-8 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {problemItems.map(({ icon: Icon, titleKey, descKey }, i) => (
            <ScrollReveal key={titleKey} delay={i * 100}>
              <div className="group relative rounded-xl border border-krishi-mist bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-krishi-leaf/40 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:hover:border-krishi-leaf/40">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-krishi-danger/10 text-krishi-danger transition-colors group-hover:bg-krishi-danger/15">
                  <Icon className="h-5 w-5" />
                </div>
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

        {/* Visual bridge into features */}
        <div
          aria-hidden
          className="mx-auto mt-8 h-12 w-px bg-gradient-to-b from-krishi-mist to-krishi-leaf/50 dark:from-krishi-dark-border dark:to-krishi-leaf/50"
        />
      </div>
    </section>
  );
}
