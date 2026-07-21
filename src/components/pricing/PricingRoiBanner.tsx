"use client";

import Link from "next/link";
import { ArrowRight, Calculator, TrendingUp } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function PricingRoiBanner() {
  const { t } = useLanguage();

  return (
    <section className="px-4 py-2 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-2xl border border-krishi-leaf/20 bg-krishi-canopy text-white shadow-xl shadow-krishi-canopy/15 dark:border-krishi-leaf/25 dark:shadow-krishi-leaf/10">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,185,66,0.2)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(143,209,158,0.12)_0%,transparent_55%)]"
            />
            <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 lg:p-10">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                  <Calculator className="h-7 w-7 text-krishi-sprout" />
                </div>
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-krishi-sprout/90">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {t("pricingPage.roiBannerBadge")}
                  </p>
                  <h2 className="mt-2 text-xl font-bold sm:text-2xl">
                    {t("pricingPage.roiBannerTitle")}
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/80">
                    {t("pricingPage.roiBannerSubtitle")}
                  </p>
                </div>
              </div>
              <Button
                asChild
                size="lg"
                className="h-12 shrink-0 gap-2 bg-white text-krishi-canopy shadow-md hover:bg-krishi-rice"
              >
                <Link href="/roi-calculator">
                  {t("pricingPage.roiBannerCta")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
