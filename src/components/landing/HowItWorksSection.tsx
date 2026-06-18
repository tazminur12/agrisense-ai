"use client";

import { ArrowRight, Camera, Sparkles, Stethoscope } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { howItWorksSteps } from "@/components/landing/landing-data";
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
    <ScrollReveal
      delay={delay}
      className="flex flex-col items-center text-center md:max-w-[240px]"
    >
      <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-krishi-leaf bg-white dark:bg-krishi-dark-surface">
        <Icon className="h-7 w-7 text-krishi-canopy dark:text-krishi-sprout" />
        <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-krishi-canopy text-xs font-bold text-white">
          {step}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
        {t(titleKey)}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
        {t(descKey)}
      </p>
    </ScrollReveal>
  );
}

function StepConnector({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`flex items-center justify-center text-krishi-leaf/50 ${className ?? ""}`}
    >
      <span className="w-8 border-t-2 border-dashed border-krishi-leaf/40 lg:w-12" />
      <ArrowRight className="mx-1 h-5 w-5 shrink-0" />
      <span className="w-8 border-t-2 border-dashed border-krishi-leaf/40 lg:w-12" />
    </div>
  );
}

export function HowItWorksSection() {
  const { t } = useLanguage();

  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 bg-krishi-mist/40 px-4 py-16 dark:bg-krishi-dark-surface/50 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-4xl">
            {t("landing.howItWorksTitle")}
          </h2>
          <p className="mt-4 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("landing.howItWorksSubtitle")}
          </p>
        </ScrollReveal>

        {/* Desktop */}
        <div className="hidden items-start justify-center gap-2 md:flex">
          {howItWorksSteps.map(({ step, titleKey, descKey }, i) => (
            <div key={titleKey} className="flex items-start">
              <StepCard
                step={step}
                titleKey={titleKey}
                descKey={descKey}
                delay={i * 120}
              />
              {i < howItWorksSteps.length - 1 && (
                <StepConnector className="mt-8 px-2" />
              )}
            </div>
          ))}
        </div>

        {/* Mobile */}
        <div className="flex flex-col items-center gap-6 md:hidden">
          {howItWorksSteps.map(({ step, titleKey, descKey }, i) => (
            <div key={titleKey} className="flex flex-col items-center">
              <StepCard
                step={step}
                titleKey={titleKey}
                descKey={descKey}
                delay={i * 120}
              />
              {i < howItWorksSteps.length - 1 && (
                <div
                  aria-hidden
                  className="my-2 h-8 w-px border-l-2 border-dashed border-krishi-leaf/40"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
