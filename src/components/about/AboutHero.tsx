"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";

export function AboutHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-krishi-sun/25 via-krishi-rice to-krishi-rice dark:from-krishi-canopy/35 dark:via-krishi-dark-bg dark:to-krishi-dark-bg"
      />
      <ScrollReveal className="relative mx-auto max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-krishi-leaf">
          {t("aboutPage.eyebrow")}
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-[1.15] tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl lg:text-[3.25rem]">
          {t("aboutPage.heroTitle")}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75 sm:text-xl">
          {t("aboutPage.heroSubtitle")}
        </p>
      </ScrollReveal>
    </section>
  );
}
