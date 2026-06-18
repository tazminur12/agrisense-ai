"use client";

import { Newspaper } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";

export function BlogHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 pb-6 pt-10 sm:px-6 sm:pb-8 sm:pt-14">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(244,185,66,0.14)_0%,transparent_52%),radial-gradient(ellipse_at_bottom_right,rgba(27,77,62,0.08)_0%,transparent_48%)] dark:bg-[radial-gradient(ellipse_at_top_left,rgba(244,185,66,0.08)_0%,transparent_52%),radial-gradient(ellipse_at_bottom_right,rgba(63,140,95,0.12)_0%,transparent_48%)]"
      />

      <ScrollReveal className="relative mx-auto max-w-7xl text-center">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-krishi-leaf backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/70 dark:text-krishi-sprout">
          <Newspaper className="h-3.5 w-3.5" />
          {t("blogPage.heroBadge")}
        </span>

        <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl lg:text-[3.2rem]">
          {t("blogPage.heroTitle")}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
          {t("blogPage.heroSubtitle")}
        </p>

        <div className="mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex min-h-11 items-center rounded-full border border-krishi-mist bg-white/80 px-4 py-2 text-sm font-semibold text-krishi-ink/80 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80 dark:text-krishi-dark-text/80">
            {t("blogPage.statPosts")}
          </span>
          <span className="inline-flex min-h-11 items-center rounded-full border border-krishi-mist bg-white/80 px-4 py-2 text-sm font-semibold text-krishi-ink/80 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80 dark:text-krishi-dark-text/80">
            {t("blogPage.statCategories")}
          </span>
          <span className="inline-flex min-h-11 items-center rounded-full border border-krishi-sun/30 bg-krishi-sun/10 px-4 py-2 text-sm font-semibold text-krishi-soil dark:text-krishi-sun">
            {t("blogPage.statLanguage")}
          </span>
        </div>
      </ScrollReveal>
    </section>
  );
}
