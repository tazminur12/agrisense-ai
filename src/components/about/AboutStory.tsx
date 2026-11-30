"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { aboutMilestones } from "@/components/about/about-data";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function AboutStory() {
  const { lang, t } = useLanguage();

  return (
    <section className="px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal>
            <LandingSectionHeader
              badge={t("aboutPage.storyBadge")}
              title={t("aboutPage.storyTitle")}
              align="left"
              className="max-w-none"
            />
            <div className="mt-8 space-y-5 text-base leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70 sm:text-lg">
              <p>{t("aboutPage.storyP1")}</p>
              <p>{t("aboutPage.storyP2")}</p>
              <p>{t("aboutPage.storyP3")}</p>
            </div>
            <blockquote
              className={cn(
                "mt-8 border-l-2 border-krishi-sun pl-5 text-lg font-medium leading-relaxed text-krishi-canopy dark:text-krishi-sprout",
                lang === "bn" ? "font-display-bn" : "font-display-en"
              )}
            >
              {t("aboutPage.storyQuote")}
            </blockquote>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=900&q=80"
                alt={t("aboutPage.storyImageAlt")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(14,26,20,0.45)_100%)]"
              />
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-16 sm:mt-20">
          <p className="mb-8 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-krishi-ink/40 dark:text-krishi-dark-text/40">
            {t("aboutPage.milestonesLabel")}
          </p>
          <div className="relative">
            <div
              aria-hidden
              className="absolute left-0 right-0 top-5 hidden h-px bg-linear-to-r from-transparent via-krishi-leaf/30 to-transparent lg:block"
            />
            <ol className="grid gap-8 sm:grid-cols-3 lg:gap-6">
              {aboutMilestones.map(({ yearKey, titleKey, descKey }, i) => (
                <li key={yearKey} className="relative">
                  <span className="relative z-10 mb-4 inline-flex h-10 items-center rounded-full border border-krishi-mist bg-white px-4 font-data text-sm font-bold text-krishi-canopy shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-sprout">
                    {t(yearKey)}
                  </span>
                  <h3
                    className={cn(
                      "text-base font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text",
                      lang === "bn" ? "font-display-bn" : undefined
                    )}
                  >
                    {t(titleKey)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-krishi-ink/60 dark:text-krishi-dark-text/60">
                    {t(descKey)}
                  </p>
                  <span className="mt-3 block font-data text-xs text-krishi-ink/30 dark:text-krishi-dark-text/30 lg:hidden">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
