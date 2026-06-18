"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";

export function AboutStory() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-krishi-mist bg-white px-4 py-16 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/30 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <ScrollReveal>
          <h2 className="text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text">
            {t("aboutPage.storyTitle")}
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80 sm:text-lg">
            <p>{t("aboutPage.storyP1")}</p>
            <p>{t("aboutPage.storyP2")}</p>
            <p>{t("aboutPage.storyP3")}</p>
          </div>
          <blockquote className="mt-8 border-l-4 border-krishi-leaf pl-5 text-lg font-medium italic text-krishi-canopy dark:text-krishi-sprout">
            {t("aboutPage.storyQuote")}
          </blockquote>
        </ScrollReveal>

        <ScrollReveal delay={120} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-krishi-mist shadow-sm dark:border-krishi-dark-border">
            <Image
              src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=900&q=80"
              alt={t("aboutPage.storyImageAlt")}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-krishi-canopy/50 via-transparent to-transparent"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
