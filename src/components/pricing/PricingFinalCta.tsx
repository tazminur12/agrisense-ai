"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function PricingFinalCta() {
  const { t } = useLanguage();

  return (
    <section className="mt-20">
      <ScrollReveal>
        <div className="relative overflow-hidden rounded-2xl bg-krishi-canopy px-6 py-12 text-center sm:px-12 sm:py-14 dark:bg-krishi-leaf">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-krishi-sun/20 via-transparent to-transparent"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-2xl font-bold tracking-tight text-white sm:text-3xl dark:text-krishi-dark-bg">
              {t("pricingPage.finalCtaTitle")}
            </h2>
            <Button
              size="lg"
              className="mt-8 bg-white text-krishi-canopy hover:bg-krishi-rice dark:bg-krishi-dark-bg dark:text-krishi-sprout dark:hover:bg-krishi-dark-surface"
              asChild
            >
              <Link href="/register">{t("pricingPage.finalCtaButton")}</Link>
            </Button>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
