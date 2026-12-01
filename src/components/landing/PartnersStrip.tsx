"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { PartnersSlider } from "@/components/partners/PartnersSlider";
import { partners } from "@/components/partners/partners-data";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function PartnersStrip() {
  const { lang, t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(143,209,158,0.14)_0%,transparent_55%)] dark:bg-[radial-gradient(ellipse_at_50%_0%,rgba(63,140,95,0.12)_0%,transparent_55%)]"
      />
      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="mb-9 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-krishi-leaf dark:text-krishi-sprout">
                {t("landing.partnersLabel")}
              </p>
              <h2
                className={cn(
                  "mt-2 text-2xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-3xl",
                  lang === "bn" ? "font-display-bn" : "font-display-en"
                )}
              >
                {t("landing.partnersTitle")}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("landing.partnersSubtitle")}
              </p>
            </div>
            <Link
              href="/partners"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-krishi-leaf transition-colors hover:text-krishi-canopy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf dark:text-krishi-sprout"
            >
              {t("landing.partnersCta")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </ScrollReveal>

        <PartnersSlider partners={partners} ariaLabel={t("landing.partnersLabel")} />
      </div>
    </section>
  );
}
