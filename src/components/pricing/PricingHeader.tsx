"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";

export function PricingHeader() {
  const { t } = useLanguage();

  return (
    <ScrollReveal className="mx-auto max-w-2xl text-center">
      <h1 className="text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-4xl lg:text-5xl">
        {t("pricingPage.title")}
      </h1>
      <p className="mt-4 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">
        {t("pricingPage.subtitle")}
      </p>
    </ScrollReveal>
  );
}
