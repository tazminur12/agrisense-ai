"use client";

import { Play } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";

export function DemoSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-krishi-mist/30 px-4 py-16 dark:bg-krishi-dark-surface/40 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text">
            {t("howItWorksPage.demoTitle")}
          </h2>
          <p className="mt-4 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("howItWorksPage.demoSubtitle")}
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-krishi-mist bg-krishi-canopy/5 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-krishi-leaf/10 via-transparent to-transparent"
            />
            <div className="relative flex flex-col items-center gap-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-krishi-canopy text-white shadow-lg dark:bg-krishi-leaf dark:text-krishi-dark-bg">
                <Play className="h-7 w-7 fill-current pl-1" />
              </div>
              <p className="text-sm font-medium text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("howItWorksPage.demoPlaceholder")}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
