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
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-krishi-ink/40 dark:text-krishi-dark-text/40">
              {t("pricingPage.paymentsLabel")}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {paymentMethods.map((key) => {
                const Icon = paymentIcons[key] ?? Wallet;
                return (
                  <span
                    key={key}
                    className="inline-flex items-center gap-2.5 text-sm font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70"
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
