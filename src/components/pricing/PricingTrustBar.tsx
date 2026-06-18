"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { paymentMethods } from "@/components/pricing/pricing-data";
import { useLanguage } from "@/hooks/useLanguage";

export function PricingTrustBar() {
  const { t } = useLanguage();

  return (
    <section className="px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="rounded-2xl border border-krishi-mist/80 bg-white/70 px-5 py-5 shadow-sm backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/70 sm:px-8 sm:py-6">
            <p className="text-center text-sm font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {t("pricingPage.paymentsLabel")}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              {paymentMethods.map((key) => (
                <span
                  key={key}
                  className="inline-flex min-h-11 items-center rounded-full border border-krishi-mist bg-krishi-rice/80 px-4 py-2 text-sm font-semibold text-krishi-ink/85 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/60 dark:text-krishi-dark-text/85"
                >
                  {t(key)}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
