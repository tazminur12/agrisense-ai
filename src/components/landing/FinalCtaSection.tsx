"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function FinalCtaSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="contact" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
      <ScrollReveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] bg-krishi-canopy px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(244,185,66,0.28)_0%,transparent_50%),radial-gradient(ellipse_at_90%_100%,rgba(143,209,158,0.18)_0%,transparent_45%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5c2 8 8 14 16 16-8 2-14 8-16 16-2-8-8-14-16-16 8-2 14-8 16-16z' fill='%23ffffff' fill-opacity='0.9'/%3E%3C/svg%3E\")",
            }}
          />

          <div className="relative mx-auto max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-krishi-sun">
              AgriSense AI
            </p>
            <h2
              className={cn(
                "mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]",
                lang === "bn" ? "font-display-bn" : "font-display-en"
              )}
            >
              {t("landing.finalCtaTitle")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {t("landing.finalCtaSubtitle")}
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Button
                size="lg"
                className="h-12 min-h-12 gap-2 bg-krishi-sun px-8 text-krishi-ink hover:bg-[#f7c65a]"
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
                className="h-12 min-h-12 border-white/30 bg-white/10 px-7 text-white hover:bg-white/18 hover:text-white"
                asChild
              >
                <Link href="/pricing">{t("landing.finalCtaSecondary")}</Link>
              </Button>
            </div>

            <p className="mt-5 text-sm text-white/65">{t("landing.noCreditCard")}</p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
