"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import {
  detailedFeatures,
  featureAccentStyles,
} from "@/components/features/features-data";
import { SmartImage } from "@/components/shared/SmartImage";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function FeaturesOverview() {
  const { lang, t } = useLanguage();

  return (
    <section className="px-4 pb-4 pt-14 sm:px-6 sm:pb-6 sm:pt-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-12 sm:mb-14">
          <LandingSectionHeader
            badge={t("featuresPage.overviewBadge")}
            title={t("featuresPage.overviewTitle")}
            subtitle={t("featuresPage.overviewSubtitle")}
          />
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {detailedFeatures.map(
            ({ id, icon: Icon, accent, titleKey, descKey, navLabelKey }, i) => {
              const styles = featureAccentStyles[accent];
              return (
                <ScrollReveal key={id} delay={i * 60}>
                  <a
                    href={`#feature-${id}`}
                    className={cn(
                      "group flex h-full flex-col rounded-2xl border border-krishi-mist/70 bg-white/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-krishi-leaf/30 hover:bg-white hover:shadow-[0_24px_48px_-28px_rgba(27,77,62,0.35)] dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80 dark:hover:bg-krishi-dark-surface sm:p-7",
                      styles.border
                    )}
                  >
                    <div
                      className={cn(
                        "mb-5 flex h-11 w-11 items-center justify-center rounded-xl transition-colors",
                        styles.icon
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-krishi-ink/40 dark:text-krishi-dark-text/40">
                      {t(navLabelKey)}
                    </p>
                    <h3
                      className={cn(
                        "mt-2 text-lg font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text",
                        lang === "bn" ? "font-display-bn" : undefined
                      )}
                    >
                      {t(titleKey)}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-krishi-ink/60 dark:text-krishi-dark-text/60">
                      {t(descKey)}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-krishi-leaf dark:text-krishi-sprout">
                      {t("featuresPage.exploreModule")}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </ScrollReveal>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}

export function FeatureDetailSections() {
  const { lang, t } = useLanguage();

  return (
    <section className="px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-7xl space-y-20 sm:space-y-28">
        {detailedFeatures.map(
          (
            {
              id,
              step,
              icon: Icon,
              accent,
              titleKey,
              longDescKey,
              bulletKeys,
              image,
              route,
              highlightKey,
            },
            i
          ) => {
            const reversed = i % 2 === 1;
            const styles = featureAccentStyles[accent];

            return (
              <ScrollReveal key={id}>
                <article id={`feature-${id}`} className="scroll-mt-36">
                  <div
                    className={cn(
                      "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
                      reversed && "lg:[direction:rtl]"
                    )}
                  >
                    <div className="lg:[direction:ltr]">
                      <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="font-data text-xs font-bold tracking-[0.14em] text-krishi-ink/35 dark:text-krishi-dark-text/35">
                          {t("featuresPage.moduleLabel")} {step}
                        </span>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
                            styles.badge
                          )}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {t(highlightKey)}
                        </span>
                      </div>

                      <h2
                        className={cn(
                          "text-2xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-3xl lg:text-[2.1rem]",
                          lang === "bn" ? "font-display-bn" : "font-display-en"
                        )}
                      >
                        {t(titleKey)}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                        {t(longDescKey)}
                      </p>

                      <ul className="mt-7 space-y-3.5">
                        {bulletKeys.map((key) => (
                          <li
                            key={key}
                            className="flex items-start gap-3 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80"
                          >
                            <span
                              className={cn(
                                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-krishi-leaf/12",
                                styles.bullet
                              )}
                            >
                              <Check className="h-3 w-3" />
                            </span>
                            {t(key)}
                          </li>
                        ))}
                      </ul>

                      <Button
                        asChild
                        className="mt-8 h-12 min-h-12 gap-2 bg-krishi-canopy px-6 hover:bg-krishi-leaf"
                      >
                        <Link href={route}>
                          {t("featuresPage.learnMore")}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>

                    <div className="relative lg:[direction:ltr]">
                      <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
                        <SmartImage
                          src={image}
                          kind="hero"
                          widthHint={900}
                          alt={t(titleKey)}
                          fill
                          className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        <div
                          aria-hidden
                          className="absolute inset-0 bg-linear-to-t from-krishi-canopy/45 via-transparent to-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          }
        )}
      </div>
    </section>
  );
}
