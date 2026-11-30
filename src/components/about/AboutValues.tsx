"use client";

import { aboutValues } from "@/components/about/about-data";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function AboutValues() {
  const { lang, t } = useLanguage();

  return (
    <section className="border-y border-krishi-mist/60 bg-krishi-mist/15 px-4 py-16 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/20 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-12 sm:mb-14">
          <LandingSectionHeader
            badge={t("aboutPage.valuesBadge")}
            title={t("aboutPage.valuesTitle")}
            subtitle={t("aboutPage.valuesSubtitle")}
          />
        </ScrollReveal>

        <div className="grid gap-8 sm:grid-cols-2 lg:gap-x-12 lg:gap-y-10">
          {aboutValues.map(({ icon: Icon, titleKey, descKey }, i) => (
            <ScrollReveal key={titleKey} delay={i * 60}>
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-krishi-canopy/8 text-krishi-canopy dark:bg-krishi-leaf/10 dark:text-krishi-sprout">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <h3
                    className={cn(
                      "text-lg font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text",
                      lang === "bn" ? "font-display-bn" : undefined
                    )}
                  >
                    {t(titleKey)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-krishi-ink/60 dark:text-krishi-dark-text/60 sm:text-[15px]">
                    {t(descKey)}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
