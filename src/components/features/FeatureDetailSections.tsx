"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import {
  detailedFeatures,
  featureAccentStyles,
} from "@/components/features/features-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function FeaturesOverview() {
  const { t } = useLanguage();

  return (
    <section className="px-4 py-14 sm:px-6 sm:py-18">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-10">
          <LandingSectionHeader
            badge={t("featuresPage.overviewBadge")}
            title={t("featuresPage.overviewTitle")}
            subtitle={t("featuresPage.overviewSubtitle")}
          />
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {detailedFeatures.map(
            ({ id, step, icon: Icon, accent, titleKey, descKey }, i) => {
              const styles = featureAccentStyles[accent];
              return (
                <ScrollReveal key={id} delay={i * 70}>
                  <a
                    href={`#feature-${id}`}
                    className={cn(
                      "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-xl dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
                      styles.border
                    )}
                  >
                    <div
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b to-transparent opacity-60",
                        styles.glow
                      )}
                    />
                    <div className="relative mb-4 flex items-center justify-between">
                      <span
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-xl transition-colors",
                          styles.icon
                        )}
                      >
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="font-data text-sm font-bold text-krishi-ink/30 dark:text-krishi-dark-text/30">
                        {step}
                      </span>
                    </div>
                    <h3 className="relative text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
                      {t(titleKey)}
                    </h3>
                    <p className="relative mt-2 flex-1 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                      {t(descKey)}
                    </p>
                    <span className="relative mt-5 inline-flex items-center gap-1 text-sm font-semibold text-krishi-leaf transition-colors group-hover:text-krishi-canopy dark:text-krishi-sprout">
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
  const { t } = useLanguage();

  return (
    <section className="px-4 py-8 sm:px-6 sm:py-12">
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
              <ScrollReveal key={id} delay={60}>
                <article
                  id={`feature-${id}`}
                  className="scroll-mt-44"
                >
                  <div
                    className={cn(
                      "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
                      reversed && "lg:[direction:rtl]"
                    )}
                  >
                    <div className={cn("lg:[direction:ltr]")}>
                      <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span
                          className={cn(
                            "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider",
                            styles.badge
                          )}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {t("featuresPage.moduleLabel")} {step}
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-3 py-1 text-xs font-medium",
                            styles.badge
                          )}
                        >
                          {t(highlightKey)}
                        </span>
                      </div>

                      <h2 className="text-2xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-3xl lg:text-[2rem]">
                        {t(titleKey)}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
                        {t(longDescKey)}
                      </p>

                      <ul className="mt-6 space-y-3">
                        {bulletKeys.map((key) => (
                          <li
                            key={key}
                            className="flex items-start gap-3 rounded-xl border border-krishi-mist/60 bg-krishi-mist/20 px-4 py-3 text-sm text-krishi-ink/85 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20 dark:text-krishi-dark-text/85"
                          >
                            <Check
                              className={cn("mt-0.5 h-4 w-4 shrink-0", styles.bullet)}
                            />
                            {t(key)}
                          </li>
                        ))}
                      </ul>

                      <Button
                        asChild
                        className="mt-8 gap-2 bg-krishi-canopy hover:bg-krishi-leaf"
                      >
                        <Link href={route}>
                          {t("featuresPage.learnMore")}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>

                    <div
                      className={cn(
                        "relative lg:[direction:ltr]",
                        reversed && "lg:order-first"
                      )}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-krishi-mist/80 shadow-xl dark:border-krishi-dark-border">
                        <Image
                          src={image}
                          alt={t(titleKey)}
                          fill
                          className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        <div
                          aria-hidden
                          className="absolute inset-0 bg-linear-to-t from-krishi-canopy/50 via-krishi-canopy/10 to-transparent"
                        />
                        <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/20 bg-white/90 p-4 shadow-lg backdrop-blur-md dark:bg-krishi-dark-surface/90">
                          <p className="text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
                            {t("featuresPage.previewLabel")}
                          </p>
                          <p className="mt-1 text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                            {t(titleKey)}
                          </p>
                        </div>
                      </div>
                      <div
                        aria-hidden
                        className={cn(
                          "absolute -bottom-4 -z-10 h-full w-full rounded-2xl bg-linear-to-br opacity-60",
                          styles.glow,
                          reversed ? "-right-4" : "-left-4"
                        )}
                      />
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
