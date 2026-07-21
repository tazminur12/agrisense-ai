"use client";

import { CreditCard, Smartphone, Wallet } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { paymentMethods } from "@/components/pricing/pricing-data";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const paymentIcons: Partial<Record<TranslationKey, typeof Wallet>> = {
  "pricingPage.paymentBkash": Wallet,
  "pricingPage.paymentNagad": Smartphone,
  "pricingPage.paymentCard": CreditCard,
};

export function PricingTrustBar() {
  const { t } = useLanguage();

  return (
    <section className="px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="rounded-2xl border border-krishi-mist/80 bg-white/60 px-5 py-6 shadow-sm backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/60 sm:px-10 sm:py-8">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-krishi-ink/45 dark:text-krishi-dark-text/45">
              {t("pricingPage.paymentsLabel")}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {paymentMethods.map((key) => {
                const Icon = paymentIcons[key] ?? Wallet;
                return (
                  <span
                    key={key}
                    className="inline-flex min-h-12 items-center gap-2.5 rounded-xl border border-krishi-mist bg-krishi-rice/50 px-5 py-3 text-sm font-semibold text-krishi-ink/85 shadow-sm transition-all hover:-translate-y-0.5 hover:border-krishi-leaf/30 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50 dark:text-krishi-dark-text/85"
                  >
                    <Icon className="h-4 w-4 text-krishi-leaf dark:text-krishi-sprout" />
                    {t(key)}
                  </span>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
