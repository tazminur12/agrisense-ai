"use client";

import { ArrowDown } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { problemItems } from "@/components/landing/landing-data";
import { useLanguage } from "@/hooks/useLanguage";

export function ProblemStrip() {
  const { t } = useLanguage();

  return (
    <section className="relative px-4 py-16 sm:px-6 sm:py-24">
      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal className="mb-12 sm:mb-14">
          <LandingSectionHeader
            badge={t("landing.problemsBadge")}
            title={t("landing.problemsTitle")}
            subtitle={t("landing.problemsSubtitle")}
          />
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {problemItems.map(({ icon: Icon, titleKey, descKey }, i) => (
            <ScrollReveal key={titleKey} delay={i * 90}>
              <div className="h-full rounded-2xl border border-krishi-mist/70 bg-white/70 p-6 transition-colors hover:border-krishi-danger/25 hover:bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface/70 dark:hover:bg-krishi-dark-surface sm:p-7">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-krishi-danger/10 text-krishi-danger">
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
          ))}
        </div>

        <ScrollReveal className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="text-sm font-medium text-krishi-leaf dark:text-krishi-sprout">
            {t("landing.problemsSolution")}
          </p>
          <ArrowDown className="h-4 w-4 text-krishi-leaf/70 dark:text-krishi-sprout/70" />
        </ScrollReveal>
      </div>
    </section>
  );
}
