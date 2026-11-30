"use client";

import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function PricingRoiBanner() {
  const { lang, t } = useLanguage();

  return (
    <section className="px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-2xl border border-krishi-mist/70 bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-krishi-canopy text-white">
                  <Calculator className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-krishi-leaf dark:text-krishi-sprout">
                    {t("pricingPage.roiBannerBadge")}
                  </p>
                  <h2
                    className={cn(
                      "mt-1.5 text-xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-2xl",
                      lang === "bn" ? "font-display-bn" : "font-display-en"
                    )}
                  >
                    {t("pricingPage.roiBannerTitle")}
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-krishi-ink/60 dark:text-krishi-dark-text/60">
                    {t("pricingPage.roiBannerSubtitle")}
                  </p>
                </div>
              </div>
              <Button
                asChild
                size="lg"
                className="h-12 min-h-12 shrink-0 gap-2 bg-krishi-canopy hover:bg-krishi-leaf"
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
