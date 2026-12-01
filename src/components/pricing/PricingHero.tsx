"use client";

import { SmartImage } from "@/components/shared/SmartImage";
import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function PricingHero() {
  const { lang, t } = useLanguage();

  return (
    <section className="relative isolate min-h-[min(68svh,560px)] overflow-hidden">
      <SmartImage kind="hero" widthHint={1920} qualityHint={85}
        src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1920&q=85"
        alt={t("pricingPage.title")}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,26,20,0.6)_0%,rgba(14,26,20,0.42)_45%,rgba(14,26,20,0.82)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgba(244,185,66,0.22)_0%,transparent_45%),radial-gradient(ellipse_at_90%_85%,rgba(63,140,95,0.18)_0%,transparent_40%)]"
      />

      <div className="relative z-10 mx-auto flex min-h-[min(68svh,560px)] w-full max-w-7xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6 sm:pb-16 lg:justify-center lg:pb-20">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <p
            className={cn(
              "text-sm font-semibold uppercase tracking-[0.18em] text-krishi-sun",
              lang === "bn" ? "tracking-[0.08em]" : "font-display-en"
            )}
          >
            AgriSense AI
          </p>
          <h1
            className={cn(
              "mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl",
              lang === "bn" ? "font-display-bn" : "font-display-en"
            )}
          >
            {t("pricingPage.title")}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg lg:mx-0">
            {t("pricingPage.subtitle")}
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <Button
              size="lg"
              asChild
              className="h-12 min-h-12 w-full gap-2 bg-krishi-sun px-8 text-krishi-ink shadow-[0_12px_40px_-12px_rgba(244,185,66,0.65)] hover:bg-[#f7c65a] sm:w-auto"
            >
              <Link href="#plans">
                {t("pricingPage.heroCta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="h-12 min-h-12 w-full gap-2 border-white/30 bg-white/10 px-8 text-white backdrop-blur-sm hover:bg-white/18 hover:text-white sm:w-auto"
            >
              <Link href="/roi-calculator">
                <Calculator className="h-4 w-4" />
                {t("pricingPage.heroRoi")}
              </Link>
            </Button>
          </div>

          <p className="mt-5 text-sm text-white/60">
            {t("pricingPage.heroSavings")} ·{" "}
            <Link
              href="#compare"
              className="font-medium text-krishi-sun underline-offset-4 hover:underline"
            >
              {t("pricingPage.heroCompare")}
            </Link>
          </p>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-krishi-rice to-transparent dark:from-krishi-dark-bg"
      />
    </section>
  );
}
