"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function FeaturesHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-krishi-sun/20 via-krishi-rice to-krishi-rice dark:from-krishi-canopy/30 dark:via-krishi-dark-bg dark:to-krishi-dark-bg"
      />
      <ScrollReveal className="relative mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl">
          {t("featuresPage.heroTitle")}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
          {t("featuresPage.heroSubtitle")}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" asChild>
            <Link href="/register">{t("featuresPage.heroCta")}</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/how-it-works">
              {t("featuresPage.heroSecondary")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </ScrollReveal>
    </section>
  );
}
