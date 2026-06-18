"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function PricingFinalCta() {
  const { t } = useLanguage();

  return (
    <section className="px-4 pb-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-2xl border border-krishi-canopy/20 bg-krishi-canopy px-6 py-12 text-center sm:px-12 sm:py-16 dark:border-krishi-leaf/20 dark:bg-krishi-leaf">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,185,66,0.22)_0%,transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(143,209,158,0.15)_0%,transparent_50%)]"
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl dark:text-krishi-dark-bg">
                {t("pricingPage.finalCtaTitle")}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg dark:text-krishi-dark-bg/80">
                {t("pricingPage.finalCtaSubtitle")}
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  size="lg"
                  className="h-12 w-full gap-2 bg-white text-krishi-canopy shadow-md hover:bg-krishi-rice sm:w-auto dark:bg-krishi-dark-bg dark:text-krishi-sprout dark:hover:bg-krishi-dark-surface"
                  asChild
                >
                  <Link href="/register">
                    {t("pricingPage.finalCtaButton")}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 w-full border-white/40 bg-transparent text-white hover:bg-white/10 sm:w-auto dark:border-krishi-dark-bg/30 dark:text-krishi-dark-bg dark:hover:bg-krishi-dark-bg/10"
                  asChild
                >
                  <Link href="/contact">{t("pricingPage.finalCtaSecondary")}</Link>
                </Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
