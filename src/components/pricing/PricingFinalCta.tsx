"use client";

import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function PricingFinalCta() {
  const { t } = useLanguage();

  return (
    <section className="px-4 pb-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl border border-krishi-canopy/25 bg-krishi-canopy px-6 py-14 text-center sm:px-12 sm:py-16 dark:border-krishi-leaf/25 dark:bg-[#143528]">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,185,66,0.22)_0%,transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(143,209,158,0.18)_0%,transparent_50%)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-krishi-sun/15 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-krishi-sprout backdrop-blur-sm">
                <Leaf className="h-6 w-6" />
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {t("pricingPage.finalCtaTitle")}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                {t("pricingPage.finalCtaSubtitle")}
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  size="lg"
                  className="h-12 w-full gap-2 bg-white px-8 text-krishi-canopy shadow-lg hover:bg-krishi-rice sm:w-auto"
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
                  className="h-12 w-full border-white/35 bg-white/5 text-white backdrop-blur-sm hover:bg-white/15 sm:w-auto"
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
