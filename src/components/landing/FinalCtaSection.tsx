"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function FinalCtaSection() {
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20"
    >
      <ScrollReveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl bg-krishi-canopy px-6 py-14 text-center sm:px-12 sm:py-16 dark:bg-krishi-leaf">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-krishi-sun/20 via-transparent to-transparent"
          />

          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl dark:text-krishi-dark-bg">
              {t("landing.finalCtaTitle")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/85 dark:text-krishi-dark-bg/85">
              {t("landing.finalCtaSubtitle")}
            </p>

            <Button
              size="lg"
              className="mt-8 bg-white text-krishi-canopy hover:bg-krishi-rice dark:bg-krishi-dark-bg dark:text-krishi-sprout dark:hover:bg-krishi-dark-surface"
              asChild
            >
              <Link href="/register">{t("landing.finalCtaButton")}</Link>
            </Button>

            <p className="mt-4 text-sm text-white/70 dark:text-krishi-dark-bg/70">
              {t("landing.noCreditCard")}
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
