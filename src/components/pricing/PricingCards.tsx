"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import {
  PRO_MONTHLY_PRICE,
  PRO_YEARLY_PRICE,
  pricingCardPlans,
  type BillingPeriod,
} from "@/components/pricing/pricing-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

interface PricingCardsProps {
  period: BillingPeriod;
}

function formatPrice(amount: number, lang: string) {
  if (lang === "bn") {
    return amount.toLocaleString("bn-BD");
  }
  return amount.toLocaleString("en-US");
}

export function PricingCards({ period }: PricingCardsProps) {
  const { t, lang } = useLanguage();
  const isYearly = period === "yearly";

  return (
    <div className="grid items-center gap-6 lg:grid-cols-3 lg:gap-8">
      {pricingCardPlans.map((plan, i) => {
        const isPro = plan.id === "pro";
        const isEnterprise = plan.isEnterprise;

        let priceDisplay: string;
        let periodLabel: string | null = null;

        if (isEnterprise) {
          priceDisplay = t("pricingPage.contactUs");
        } else if (plan.id === "free") {
          priceDisplay = lang === "bn" ? "০" : "0";
        } else {
          const amount = isYearly ? PRO_YEARLY_PRICE : PRO_MONTHLY_PRICE;
          priceDisplay = formatPrice(amount, lang);
          periodLabel = isYearly
            ? t("pricingPage.perYear")
            : t("pricingPage.perMonth");
        }

        return (
          <ScrollReveal key={plan.id} delay={i * 100}>
            <div
              className={cn(
                "relative flex h-full flex-col rounded-xl border bg-white p-6 transition-all duration-300 dark:bg-krishi-dark-surface",
                isPro
                  ? "z-10 border-krishi-canopy shadow-xl ring-2 ring-krishi-canopy/20 lg:scale-105 lg:p-8 dark:border-krishi-leaf dark:ring-krishi-leaf/20"
                  : "border-krishi-mist dark:border-krishi-dark-border"
              )}
            >
              {isPro && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-krishi-canopy px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-sm dark:bg-krishi-leaf dark:text-krishi-dark-bg">
                  {t("pricingPage.popular")}
                </span>
              )}

              <h3 className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {t(plan.nameKey)}
              </h3>

              <div className="mt-4 flex items-baseline gap-1 overflow-hidden">
                {!isEnterprise && (
                  <span className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                    ৳
                  </span>
                )}
                <span
                  key={`${plan.id}-${period}`}
                  className={cn(
                    "font-bold tracking-tight text-krishi-canopy transition-all duration-300 dark:text-krishi-sprout",
                    isEnterprise ? "text-2xl" : "text-4xl",
                    "animate-in fade-in slide-in-from-bottom-2 duration-300"
                  )}
                >
                  {priceDisplay}
                </span>
                {periodLabel && (
                  <span className="text-sm text-krishi-ink/60 transition-opacity duration-300 dark:text-krishi-dark-text/60">
                    {periodLabel}
                  </span>
                )}
                {plan.id === "free" && (
                  <span className="ml-1 text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
                    ({t("pricingPage.freeLabel")})
                  </span>
                )}
              </div>

              {"descKey" in plan && plan.descKey && (
                <p className="mt-2 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                  {t(plan.descKey)}
                </p>
              )}

              <ul className="mt-6 flex-1 space-y-3">
                {plan.featureKeys.map((featureKey) => (
                  <li
                    key={featureKey}
                    className="flex items-start gap-2 text-sm text-krishi-ink/80 dark:text-krishi-dark-text/80"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf" />
                    {t(featureKey)}
                  </li>
                ))}
              </ul>

              <Button
                className="mt-6 w-full"
                variant={plan.variant}
                asChild
              >
                <Link href={plan.href}>{t(plan.ctaKey)}</Link>
              </Button>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
