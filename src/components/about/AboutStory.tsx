"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { aboutMilestones } from "@/components/about/about-data";
import { useLanguage } from "@/hooks/useLanguage";

export function AboutStory() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-krishi-mist/80 bg-white/50 px-4 py-16 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <ScrollReveal>
            <LandingSectionHeader
              badge={t("aboutPage.storyBadge")}
              title={t("aboutPage.storyTitle")}
              align="left"
              className="max-w-none"
            />
            <div className="mt-8 space-y-5 text-base leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80 sm:text-lg">
              <p>{t("aboutPage.storyP1")}</p>
              <p>{t("aboutPage.storyP2")}</p>
              <p>{t("aboutPage.storyP3")}</p>
            </div>
            <blockquote className="mt-8 rounded-2xl border border-krishi-leaf/20 bg-krishi-leaf/5 px-5 py-5 text-lg font-medium italic leading-relaxed text-krishi-canopy dark:border-krishi-sprout/20 dark:bg-krishi-sprout/5 dark:text-krishi-sprout">
              {t("aboutPage.storyQuote")}
            </blockquote>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-2xl border border-krishi-mist shadow-md dark:border-krishi-dark-border">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=900&q=80"
                    alt={t("aboutPage.storyImageAlt")}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-krishi-mist/80 bg-krishi-rice/60 p-5 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/60 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
                  {t("aboutPage.milestonesLabel")}
                </p>
                <ol className="mt-5 space-y-5">
                  {aboutMilestones.map(({ yearKey, titleKey, descKey }, i) => (
                    <li key={yearKey} className="relative flex gap-4">
                      {i < aboutMilestones.length - 1 ? (
                        <span
                          aria-hidden
                          className="absolute left-5 top-11 h-[calc(100%-0.25rem)] w-px bg-krishi-leaf/25"
                        />
                      ) : null}
                      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/10 font-data text-xs font-bold text-krishi-canopy dark:text-krishi-sprout">
                        {t(yearKey)}
                      </span>
                      <div className="min-w-0 pb-1">
                        <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                          {t(titleKey)}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                          {t(descKey)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
