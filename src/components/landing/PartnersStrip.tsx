"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { PartnersSlider } from "@/components/partners/PartnersSlider";
import { partners } from "@/components/partners/partners-data";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function PartnersStrip() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-krishi-mist/80 bg-linear-to-r from-white via-krishi-rice/50 to-white px-4 py-10 dark:border-krishi-dark-border dark:from-krishi-dark-bg dark:via-krishi-dark-surface/30 dark:to-krishi-dark-bg sm:px-6 sm:py-12">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="mb-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-krishi-ink/50 dark:text-krishi-dark-text/50 sm:text-left">
                {t("landing.partnersLabel")}
              </p>
              <p className="mt-1 text-center text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60 sm:text-left">
                {t("landing.partnersSliderHint")}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="gap-1.5 text-krishi-leaf hover:text-krishi-canopy dark:text-krishi-sprout"
            >
              <Link href="/partners">
                {t("landing.partnersCta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>

        <PartnersSlider partners={partners} ariaLabel={t("landing.partnersLabel")} />
      </div>
    </section>
  );
}
