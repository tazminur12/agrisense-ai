"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function FinalCtaSection() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20">
      <ScrollReveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-linear-to-br from-krishi-canopy via-krishi-leaf to-krishi-canopy px-6 py-14 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(244,185,66,0.25)_0%,transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(143,209,158,0.2)_0%,transparent_50%)]"
          />

          <div className="relative">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/90">
              <Sparkles className="h-3.5 w-3.5 text-krishi-sun" />
              {t("landing.finalCtaBadge")}
            </span>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t("landing.finalCtaTitle")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/85">
              {t("landing.finalCtaSubtitle")}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                size="lg"
                className="h-12 gap-2 bg-white px-8 text-krishi-canopy shadow-lg hover:bg-krishi-rice"
                asChild
              >
                <Link href="/register">
                  {t("landing.finalCtaButton")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 border-white/35 bg-white/10 px-8 text-white hover:bg-white/20 hover:text-white"
                asChild
              >
                <Link href="/pricing">{t("landing.finalCtaSecondary")}</Link>
              </Button>
            </div>

            <p className="mt-5 text-sm text-white/70">
              {t("landing.noCreditCard")}
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
