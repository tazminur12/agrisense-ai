"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import {
  processStepsDetailed,
  stepAccentStyles,
} from "@/components/how-it-works/how-it-works-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function ProcessSteps() {
  const { t } = useLanguage();

  return (
    <section id="process" className="scroll-mt-32 px-4 py-14 sm:px-6 sm:py-18">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-14">
          <LandingSectionHeader
            badge={t("howItWorksPage.processBadge")}
            title={t("howItWorksPage.processTitle")}
            subtitle={t("howItWorksPage.processSubtitle")}
          />
        </ScrollReveal>

        <div className="space-y-8 lg:space-y-10">
          {processStepsDetailed.map(
            (
              {
                step,
                icon: Icon,
                accent,
                titleKey,
                longDescKey,
                detailKeys,
                highlightKey,
                route,
              },
              i
            ) => {
              const reversed = i % 2 === 1;
              const styles = stepAccentStyles[accent];

              return (
                <ScrollReveal key={titleKey} delay={i * 90}>
                  <article
                    id={`process-step-${step}`}
                    className={cn(
                      "group relative overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white transition-all hover:shadow-xl dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
                      styles.border
                    )}
                  >
                    <div
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b to-transparent opacity-70",
                        styles.glow
                      )}
                    />

                    <div
                      className={cn(
                        "relative grid gap-8 p-6 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-12",
                        reversed && "lg:[direction:rtl]"
                      )}
                    >
                      <div className={cn("lg:[direction:ltr]")}>
                        <div className="mb-4 flex flex-wrap items-center gap-3">
                          <span
                            className={cn(
                              "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider",
                              styles.badge
                            )}
                          >
                            <Icon className="h-3.5 w-3.5" />
                            {t("howItWorksPage.stepLabel")} {step}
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

                        <h3 className="text-2xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-3xl">
                          {t(titleKey)}
                        </h3>
                        <p className="mt-4 leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
                          {t(longDescKey)}
                        </p>

                        <ul className="mt-6 grid gap-3 sm:grid-cols-1">
                          {detailKeys.map((key) => (
                            <li
                              key={key}
                              className="flex items-start gap-3 rounded-xl border border-krishi-mist/60 bg-krishi-mist/20 px-4 py-3 text-sm text-krishi-ink/85 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20 dark:text-krishi-dark-text/85"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf dark:text-krishi-sprout" />
                              {t(key)}
                            </li>
                          ))}
                        </ul>

                        <Button
                          asChild
                          className="mt-6 gap-2 bg-krishi-canopy hover:bg-krishi-leaf"
                        >
                          <Link href={route}>
                            {t("howItWorksPage.tryStep")}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>

                      <div
                        className={cn(
                          "lg:[direction:ltr]",
                          reversed && "lg:order-first"
                        )}
                      >
                        <div className="relative overflow-hidden rounded-2xl border border-krishi-mist/70 bg-linear-to-br from-krishi-rice to-krishi-mist/40 p-6 shadow-inner dark:border-krishi-dark-border dark:from-krishi-dark-bg dark:to-krishi-dark-surface/80">
                          <div className="mb-4 flex items-center justify-between">
                            <span className="text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
                              {t("howItWorksPage.previewLabel")}
                            </span>
                            <span className="font-data text-xs font-bold text-krishi-leaf dark:text-krishi-sprout">
                              {step}
                            </span>
                          </div>

                          <div
                            className={cn(
                              "flex h-14 w-14 items-center justify-center rounded-2xl transition-colors",
                              styles.icon
                            )}
                          >
                            <Icon className="h-7 w-7" />
                          </div>

                          <p className="mt-5 text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
                            {t(titleKey)}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                            {t(highlightKey)}
                          </p>

                          <div className="mt-6 h-2 overflow-hidden rounded-full bg-krishi-mist dark:bg-krishi-dark-border">
                            <div
                              className={cn(
                                "h-full rounded-full transition-all",
                                styles.line,
                                step === "01" && "w-1/3",
                                step === "02" && "w-2/3",
                                step === "03" && "w-full"
                              )}
                            />
                          </div>
                          <p className="mt-2 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                            {t("howItWorksPage.progressLabel")}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}
