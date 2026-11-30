"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { PartnersSlider } from "@/components/partners/PartnersSlider";
import { partners } from "@/components/partners/partners-data";
import { useLanguage } from "@/hooks/useLanguage";

export function PartnersStrip() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-krishi-mist/60 px-4 py-12 dark:border-krishi-dark-border sm:px-6 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("landing.partnersLabel")}
              </p>
              <p className="mt-2 max-w-md text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                {t("landing.partnersSliderHint")}
              </p>
            </div>
            <Link
              href="/partners"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-krishi-leaf transition-colors hover:text-krishi-canopy dark:text-krishi-sprout"
            >
              {t("landing.partnersCta")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>

        <PartnersSlider partners={partners} ariaLabel={t("landing.partnersLabel")} />
      </div>
    </section>
  );
}
