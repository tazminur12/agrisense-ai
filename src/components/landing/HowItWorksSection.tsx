"use client";

import Link from "next/link";
import { ArrowRight, Camera, Sparkles, Stethoscope } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { howItWorksSteps } from "@/components/landing/landing-data";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

const stepIcons = [Camera, Sparkles, Stethoscope];

function StepCard({
  step,
  titleKey,
  descKey,
  delay,
}: {
  step: number;
  titleKey: (typeof howItWorksSteps)[number]["titleKey"];
  descKey: (typeof howItWorksSteps)[number]["descKey"];
  delay: number;
}) {
  const { t } = useLanguage();
  const Icon = stepIcons[step - 1];

  return (
    <ScrollReveal delay={delay} className="relative flex flex-1 flex-col">
      <div className="flex h-full flex-col rounded-2xl border border-krishi-mist/80 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-krishi-leaf/35 hover:shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div className="relative mx-auto mb-5">
          <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl border border-krishi-leaf/25 bg-linear-to-br from-krishi-rice to-white shadow-md dark:from-krishi-dark-bg dark:to-krishi-dark-surface">
            <Icon className="h-7 w-7 text-krishi-canopy dark:text-krishi-sprout" />
          </div>
          <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-krishi-canopy to-krishi-leaf font-data text-sm font-bold text-white shadow-sm">
            {String(step).padStart(2, "0")}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
          {t(titleKey)}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
          {t(descKey)}
        </p>
      </div>
    </ScrollReveal>
  );
}

export function HowItWorksSection() {
  const { t } = useLanguage();

  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 bg-linear-to-b from-krishi-mist/40 via-krishi-mist/20 to-transparent px-4 py-16 dark:from-krishi-dark-surface/40 dark:via-krishi-dark-surface/20 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-14">
          <LandingSectionHeader
            badge={t("landing.howItWorksBadge")}
            title={t("landing.howItWorksTitle")}
            subtitle={t("landing.howItWorksSubtitle")}
          />
        </ScrollReveal>

        <div className="relative">
          <div
            aria-hidden
            className="absolute left-[16.67%] right-[16.67%] top-12 hidden h-px bg-linear-to-r from-transparent via-krishi-leaf/40 to-transparent md:block"
          />

          <div className="grid gap-6 md:grid-cols-3">
            {howItWorksSteps.map(({ step, titleKey, descKey }, i) => (
              <StepCard
                key={titleKey}
                step={step}
                titleKey={titleKey}
                descKey={descKey}
                delay={i * 120}
              />
            ))}
          </div>
        </div>

        <ScrollReveal className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" asChild className="h-12 gap-2 bg-krishi-canopy shadow-lg shadow-krishi-canopy/15 hover:bg-krishi-leaf">
            <Link href="/register">
              {t("landing.howItWorksCta")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="h-12 gap-2">
            <Link href="/how-it-works">{t("landing.howItWorksLearnMore")}</Link>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
}
