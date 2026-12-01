"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { getCheckoutHref } from "@/components/checkout/checkout-data";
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
  return amount.toLocaleString(lang === "bn" ? "bn-BD" : "en-US");
}

export function PricingCards({ period }: PricingCardsProps) {
  const { t, lang } = useLanguage();
  const isYearly = period === "yearly";
  const yearlyMonthlyEquiv = Math.round(PRO_YEARLY_PRICE / 12);

  return (
    <div className="grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
      {pricingCardPlans.map((plan, i) => {
        const isPro = plan.id === "pro";
        const isEnterprise = plan.isEnterprise;
        const Icon = plan.icon;

        let priceDisplay: string;
        let periodLabel: string | null = null;
        let showEquiv = false;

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
          showEquiv = isYearly;
        }

        return (
          <ScrollReveal
            key={plan.id}
            delay={i * 70}
            className={cn(isPro && "lg:-mt-3 lg:mb-3")}
          >
            <article
              className={cn(
                "group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 dark:bg-krishi-dark-surface",
                isPro
                  ? "border-krishi-canopy/50 shadow-[0_28px_60px_-32px_rgba(27,77,62,0.55)] ring-1 ring-krishi-canopy/10 lg:scale-[1.02] dark:border-krishi-leaf/40"
                  : "border-krishi-mist/70 hover:-translate-y-1 hover:border-krishi-leaf/30 hover:shadow-[0_24px_48px_-28px_rgba(27,77,62,0.3)] dark:border-krishi-dark-border"
              )}
            >
              {isPro ? (
                <div className="absolute inset-x-0 top-0 flex justify-center">
                  <span className="rounded-b-xl bg-krishi-sun px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-krishi-ink">
                    {t("pricingPage.popular")}
                  </span>
                </div>
              ) : null}

              <div className="relative flex flex-1 flex-col p-6 pt-8 sm:p-7 sm:pt-9">
                <div
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-xl",
                    isPro
                      ? "bg-krishi-canopy text-white"
                      : "bg-krishi-canopy/8 text-krishi-canopy dark:bg-krishi-leaf/10 dark:text-krishi-sprout"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3
                  className={cn(
                    "mt-5 text-xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text",
                    lang === "bn" ? "font-display-bn" : "font-display-en"
                  )}
                >
                  {t(plan.nameKey)}
                </h3>
                <p className="mt-1.5 min-h-[2.5rem] text-sm leading-relaxed text-krishi-ink/55 dark:text-krishi-dark-text/55">
                  {t(plan.descKey)}
                </p>

                <div className="mt-6 border-b border-krishi-mist/70 pb-6 dark:border-krishi-dark-border">
                  <div className="flex flex-wrap items-baseline gap-x-1 gap-y-1">
                    {!isEnterprise && (
                      <span className="text-base font-semibold text-krishi-ink/45 dark:text-krishi-dark-text/45">
                        ৳
                      </span>
                    )}
                    <span
                      key={`${plan.id}-${period}`}
                      className={cn(
                        "font-data font-bold tracking-tight text-krishi-canopy dark:text-krishi-sprout",
                        isEnterprise ? "text-2xl sm:text-3xl" : "text-4xl sm:text-[2.75rem]"
                      )}
                    >
                      {priceDisplay}
                    </span>
                    {periodLabel ? (
                      <span className="text-sm font-medium text-krishi-ink/50 dark:text-krishi-dark-text/50">
                        {periodLabel}
                      </span>
                    ) : null}
                    {plan.id === "free" ? (
                      <span className="w-full text-xs font-medium text-krishi-ink/40 dark:text-krishi-dark-text/40">
                        {t("pricingPage.freeLabel")}
                      </span>
                    ) : null}
                  </div>
                  {showEquiv ? (
                    <p className="mt-2 text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
                      {t("pricingPage.yearlyEquivalent").replace(
                        "{amount}",
                        `৳${formatPrice(yearlyMonthlyEquiv, lang)}`
                      )}
                    </p>
                  ) : null}
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.featureKeys.map((featureKey) => (
                    <li
                      key={featureKey}
                      className="flex items-start gap-3 text-sm leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf dark:text-krishi-sprout"
                        strokeWidth={2.5}
                      />
                      {t(featureKey)}
                    </li>
                  ))}
                </ul>

                <Button
                  className={cn(
                    "mt-8 h-12 min-h-12 w-full text-base font-semibold",
                    isPro && "bg-krishi-sun text-krishi-ink hover:bg-[#f7c65a]"
                  )}
                  variant={isPro ? "default" : plan.variant}
                  asChild
                >
                  <Link href={isPro ? getCheckoutHref(period) : plan.href}>
                    {t(plan.ctaKey)}
                    {isPro ? <ArrowRight className="ml-1 h-4 w-4" /> : null}
                  </Link>
                </Button>
              </div>
            </article>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
