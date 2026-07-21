"use client";

import { ArrowDown } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { problemItems } from "@/components/landing/landing-data";
import { useLanguage } from "@/hooks/useLanguage";

export function ProblemStrip() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(196,69,54,0.04)_0%,transparent_55%)]"
      />
      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal className="mb-12">
          <LandingSectionHeader
            badge={t("landing.problemsBadge")}
            title={t("landing.problemsTitle")}
            subtitle={t("landing.problemsSubtitle")}
          />
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
          {problemItems.map(({ icon: Icon, titleKey, descKey }, i) => (
            <ScrollReveal key={titleKey} delay={i * 100}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-krishi-danger/30 hover:shadow-xl hover:shadow-krishi-danger/5 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-krishi-danger/5 transition-transform group-hover:scale-110"
                />
                <div className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-krishi-danger/10 text-krishi-danger">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="relative font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {t(titleKey)}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                  {t(descKey)}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-12 flex flex-col items-center gap-2 text-center">
          <p className="text-sm font-semibold text-krishi-leaf dark:text-krishi-sprout">
            {t("landing.problemsSolution")}
          </p>
          <div
            aria-hidden
            className="flex h-10 w-10 items-center justify-center rounded-full border border-krishi-leaf/30 bg-krishi-leaf/8 text-krishi-leaf dark:border-krishi-sprout/30 dark:bg-krishi-sprout/10 dark:text-krishi-sprout"
          >
            <ArrowDown className="h-4 w-4" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
