"use client";

import Link from "next/link";
import { ArrowRight, Camera, Sparkles, Stethoscope } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { howItWorksSteps } from "@/components/landing/landing-data";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

const stepIcons = [Camera, Sparkles, Stethoscope];

export function HowItWorksSection() {
  const { t } = useLanguage();

  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 bg-krishi-mist/25 px-4 py-16 dark:bg-krishi-dark-surface/25 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-12 sm:mb-16">
          <LandingSectionHeader
            badge={t("landing.howItWorksBadge")}
            title={t("landing.howItWorksTitle")}
            subtitle={t("landing.howItWorksSubtitle")}
          />
        </ScrollReveal>

        <div className="relative">
          <div
            aria-hidden
            className="absolute left-[16%] right-[16%] top-10 hidden h-px bg-linear-to-r from-transparent via-krishi-leaf/35 to-transparent md:block"
          />

          <div className="grid gap-5 md:grid-cols-3 md:gap-6">
            {howItWorksSteps.map(({ step, titleKey, descKey }, i) => {
              const Icon = stepIcons[step - 1];
              return (
                <ScrollReveal key={titleKey} delay={i * 100}>
                  <div className="relative flex h-full flex-col rounded-2xl border border-krishi-mist/70 bg-white/90 p-6 text-center dark:border-krishi-dark-border dark:bg-krishi-dark-surface/90 sm:p-7">
                    <div className="relative mx-auto mb-5">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-krishi-canopy/[0.08] text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="absolute -right-1.5 -top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-krishi-canopy font-data text-xs font-bold text-white">
                        {String(step).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text">
                      {t(titleKey)}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-krishi-ink/60 dark:text-krishi-dark-text/60">
                      {t(descKey)}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        <ScrollReveal className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:mt-12 sm:flex-row sm:items-center">
          <Button
            size="lg"
            asChild
            className="h-12 min-h-12 gap-2 bg-krishi-canopy px-7 shadow-[0_16px_40px_-20px_rgba(27,77,62,0.55)] hover:bg-krishi-leaf"
          >
            <Link href="/register">
              {t("landing.howItWorksCta")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="h-12 min-h-12 gap-2 border-krishi-mist bg-transparent dark:border-krishi-dark-border"
          >
            <Link href="/how-it-works">{t("landing.howItWorksLearnMore")}</Link>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
}
