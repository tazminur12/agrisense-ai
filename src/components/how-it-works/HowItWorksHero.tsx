"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function HowItWorksHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-krishi-leaf/15 via-krishi-rice to-krishi-rice dark:from-krishi-canopy/25 dark:via-krishi-dark-bg dark:to-krishi-dark-bg"
      />
      <ScrollReveal className="relative mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl">
          {t("howItWorksPage.heroTitle")}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
          {t("howItWorksPage.heroSubtitle")}
        </p>
        <Button size="lg" className="mt-10" asChild>
          <Link href="/register">{t("howItWorksPage.heroCta")}</Link>
        </Button>
      </ScrollReveal>
    </section>
  );
}
