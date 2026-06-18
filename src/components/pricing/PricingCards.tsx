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
    <div className="grid items-stretch gap-5 sm:gap-6 lg:grid-cols-3 lg:gap-8">
      {pricingCardPlans.map((plan, i) => {
        const isPro = plan.id === "pro";
        const isEnterprise = plan.isEnterprise;
        const Icon = plan.icon;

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
          <ScrollReveal
            key={plan.id}
            delay={i * 100}
            className={cn(isPro && "order-first lg:order-none")}
          >
            <div
              className={cn(
                "relative flex h-full flex-col rounded-2xl border bg-white p-6 transition-all duration-300 dark:bg-krishi-dark-surface sm:p-7",
                isPro
                  ? "z-10 border-krishi-canopy shadow-xl shadow-krishi-canopy/10 ring-1 ring-krishi-canopy/20 lg:-translate-y-1 lg:p-8 dark:border-krishi-leaf dark:shadow-krishi-leaf/10 dark:ring-krishi-leaf/20"
                  : "border-krishi-mist/80 hover:-translate-y-0.5 hover:shadow-lg dark:border-krishi-dark-border"
              )}
            >
              {isPro ? (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-28 rounded-t-2xl bg-linear-to-b from-krishi-canopy/10 via-krishi-leaf/5 to-transparent dark:from-krishi-leaf/12"
                />
              ) : null}

              {isPro && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-linear-to-r from-krishi-canopy to-krishi-leaf px-4 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-md">
                  {t("pricingPage.popular")}
                </span>
              )}

              <div className="relative">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/10 text-krishi-canopy dark:text-krishi-sprout">
                    <Icon className="h-5 w-5" />
                  </div>
                  {isPro && isYearly ? (
                    <span className="rounded-full bg-krishi-sun/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-krishi-soil dark:text-krishi-sun">
                      {t("pricingPage.yearlySavings")}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-4 text-xl font-bold text-krishi-ink dark:text-krishi-dark-text">
                  {t(plan.nameKey)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                  {t(plan.descKey)}
                </p>

                <div className="mt-5 flex flex-wrap items-baseline gap-1">
                  {!isEnterprise && (
                    <span className="text-sm font-medium text-krishi-ink/60 dark:text-krishi-dark-text/60">
                      ৳
                    </span>
                  )}
                  <span
                    key={`${plan.id}-${period}`}
                    className={cn(
                      "font-data font-bold tracking-tight text-krishi-canopy transition-all duration-300 dark:text-krishi-sprout",
                      isEnterprise ? "text-2xl sm:text-3xl" : "text-4xl sm:text-5xl",
                      "animate-in fade-in slide-in-from-bottom-2 duration-300"
                    )}
                  >
                    {priceDisplay}
                  </span>
                  {periodLabel && (
                    <span className="text-sm font-medium text-krishi-ink/60 transition-opacity duration-300 dark:text-krishi-dark-text/60">
                      {periodLabel}
                    </span>
                  )}
                  {plan.id === "free" && (
                    <span className="ml-1 text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
                      ({t("pricingPage.freeLabel")})
                    </span>
                  )}
                </div>
              </div>

              <ul className="relative mt-6 flex-1 space-y-3 border-t border-krishi-mist/80 pt-6 dark:border-krishi-dark-border">
                {plan.featureKeys.map((featureKey) => (
                  <li
                    key={featureKey}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf dark:text-krishi-sprout" />
                    {t(featureKey)}
                  </li>
                ))}
              </ul>

              <Button
                className={cn(
                  "relative mt-6 h-11 w-full text-base font-semibold",
                  isPro && "bg-krishi-canopy shadow-md hover:bg-krishi-leaf"
                )}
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
