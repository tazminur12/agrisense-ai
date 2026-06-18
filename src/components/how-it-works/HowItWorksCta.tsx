"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function HowItWorksCta() {
  const { t } = useLanguage();

  return (
    <section className="px-4 pb-16 sm:px-6 sm:pb-20">
      <ScrollReveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl bg-krishi-canopy px-6 py-14 text-center sm:px-12 dark:bg-krishi-leaf">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-krishi-sun/20 via-transparent to-transparent"
          />
          <div className="relative">
            <h2 className="text-2xl font-bold text-white sm:text-3xl dark:text-krishi-dark-bg">
              {t("howItWorksPage.ctaTitle")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85 dark:text-krishi-dark-bg/85">
              {t("howItWorksPage.ctaSubtitle")}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                size="lg"
                className="bg-white text-krishi-canopy hover:bg-krishi-rice dark:bg-krishi-dark-bg dark:text-krishi-sprout"
                asChild
              >
                <Link href="/register">{t("howItWorksPage.ctaButton")}</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 bg-transparent text-white hover:bg-white/10 dark:border-krishi-dark-bg/40 dark:text-krishi-dark-bg"
                asChild
              >
                <Link href="/features">{t("howItWorksPage.watchFeatures")}</Link>
              </Button>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
