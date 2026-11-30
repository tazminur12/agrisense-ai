"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { processStepsDetailed } from "@/components/how-it-works/how-it-works-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function ProcessSteps() {
  const { lang, t } = useLanguage();

  return (
    <section id="process" className="scroll-mt-32 px-4 pb-16 sm:px-6 sm:pb-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-12 sm:mb-16">
          <LandingSectionHeader
            badge={t("howItWorksPage.processBadge")}
            title={t("howItWorksPage.processTitle")}
            subtitle={t("howItWorksPage.processSubtitle")}
          />
        </ScrollReveal>

        <div className="space-y-16 sm:space-y-24">
          {processStepsDetailed.map(
            (
              {
                step,
                icon: Icon,
                titleKey,
                longDescKey,
                detailKeys,
                highlightKey,
                route,
                image,
              },
              i
            ) => {
              const reversed = i % 2 === 1;

              return (
                <ScrollReveal key={titleKey} delay={i * 60}>
                  <article
                    id={`process-step-${step}`}
                    className={cn(
                      "grid items-center gap-8 lg:grid-cols-2 lg:gap-14",
                      reversed && "lg:[direction:rtl]"
                    )}
                  >
                    <div className="lg:[direction:ltr]">
                      <div className="mb-4 flex flex-wrap items-center gap-3">
                        <span className="font-data text-sm font-bold tracking-wider text-krishi-leaf dark:text-krishi-sprout">
                          {step}
                        </span>
                        <span className="text-sm text-krishi-ink/40 dark:text-krishi-dark-text/40">
                          ·
                        </span>
                        <span className="text-sm font-medium text-krishi-ink/55 dark:text-krishi-dark-text/55">
                          {t(highlightKey)}
                        </span>
                      </div>

                      <h3
                        className={cn(
                          "text-2xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-3xl",
                          lang === "bn" ? "font-display-bn" : "font-display-en"
                        )}
                      >
                        {t(titleKey)}
                      </h3>
                      <p className="mt-4 max-w-lg text-base leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                        {t(longDescKey)}
                      </p>

                      <ul className="mt-6 space-y-3">
                        {detailKeys.map((key) => (
                          <li
                            key={key}
                            className="flex items-start gap-3 text-sm leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf dark:text-krishi-sprout" />
                            {t(key)}
                          </li>
                        ))}
                      </ul>

                      <Button
                        asChild
                        className="mt-7 h-11 min-h-11 gap-2 bg-krishi-canopy hover:bg-krishi-leaf"
                      >
                        <Link href={route}>
                          {t("howItWorksPage.tryStep")}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>

                    <div className={cn("lg:[direction:ltr]", reversed && "lg:order-first")}>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                        <Image
                          src={image}
                          alt={t(titleKey)}
                          fill
                          className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        <div
                          aria-hidden
                          className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(14,26,20,0.45)_100%)]"
                        />
                        <div className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-xl bg-white/90 px-3.5 py-2.5 shadow-sm backdrop-blur-sm dark:bg-krishi-dark-surface/90">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-krishi-canopy text-white">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                            {t("howItWorksPage.stepLabel")} {step}
                          </span>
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
