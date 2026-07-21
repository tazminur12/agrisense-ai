"use client";

import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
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
  return amount.toLocaleString(lang === "bn" ? "bn-BD" : "en-US");
}

export function PricingCards({ period }: PricingCardsProps) {
  const { t, lang } = useLanguage();
  const isYearly = period === "yearly";
  const yearlyMonthlyEquiv = Math.round(PRO_YEARLY_PRICE / 12);

  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-3 lg:gap-5 xl:gap-8">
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
            delay={i * 90}
            className={cn(isPro && "lg:-mt-2 lg:mb-2")}
          >
            <article
              className={cn(
                "group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 dark:bg-krishi-dark-surface",
                isPro
                  ? "border-krishi-canopy/40 shadow-2xl shadow-krishi-canopy/15 ring-1 ring-krishi-canopy/15 lg:scale-[1.03] dark:border-krishi-leaf/40 dark:shadow-krishi-leaf/10 dark:ring-krishi-leaf/20"
                  : "border-krishi-mist/80 hover:-translate-y-1 hover:border-krishi-leaf/30 hover:shadow-xl hover:shadow-krishi-canopy/5 dark:border-krishi-dark-border"
              )}
            >
              {isPro ? (
                <>
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-linear-to-b from-krishi-canopy/12 via-krishi-leaf/5 to-transparent dark:from-krishi-leaf/15"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-krishi-sun/20 blur-2xl"
                  />
                </>
              ) : null}

              {isPro ? (
                <div className="absolute inset-x-0 top-0 flex justify-center">
                  <span className="inline-flex items-center gap-1.5 rounded-b-xl bg-linear-to-r from-krishi-canopy via-krishi-leaf to-krishi-canopy px-5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white shadow-md">
                    <Sparkles className="h-3 w-3" />
                    {t("pricingPage.popular")}
                  </span>
                </div>
              ) : null}

              <div className="relative flex flex-1 flex-col p-6 pt-8 sm:p-7 sm:pt-9">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-sm",
                      isPro
                        ? "bg-linear-to-br from-krishi-canopy to-krishi-leaf text-white"
                        : "bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/10 text-krishi-canopy dark:text-krishi-sprout"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  {isPro && isYearly ? (
                    <span className="rounded-full border border-krishi-sun/30 bg-krishi-sun/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-krishi-soil dark:text-krishi-sun">
                      {t("pricingPage.yearlySavings")}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-5 text-xl font-bold text-krishi-ink dark:text-krishi-dark-text">
                  {t(plan.nameKey)}
                </h3>
                <p className="mt-1.5 min-h-[2.5rem] text-sm leading-relaxed text-krishi-ink/60 dark:text-krishi-dark-text/60">
                  {t(plan.descKey)}
                </p>

                <div className="mt-6 border-b border-krishi-mist/80 pb-6 dark:border-krishi-dark-border">
                  <div className="flex flex-wrap items-baseline gap-x-1 gap-y-1">
                    {!isEnterprise && (
                      <span className="text-base font-semibold text-krishi-ink/50 dark:text-krishi-dark-text/50">
                        ৳
                      </span>
                    )}
                    <span
                      key={`${plan.id}-${period}`}
                      className={cn(
                        "font-data font-bold tracking-tight text-krishi-canopy transition-all duration-300 dark:text-krishi-sprout",
                        isEnterprise ? "text-2xl sm:text-3xl" : "text-4xl sm:text-[2.75rem]",
                        "animate-in fade-in slide-in-from-bottom-2 duration-300"
                      )}
                    >
                      {priceDisplay}
                    </span>
                    {periodLabel ? (
                      <span className="text-sm font-medium text-krishi-ink/55 dark:text-krishi-dark-text/55">
                        {periodLabel}
                      </span>
                    ) : null}
                    {plan.id === "free" ? (
                      <span className="w-full text-xs font-medium text-krishi-ink/45 dark:text-krishi-dark-text/45">
                        {t("pricingPage.freeLabel")}
                      </span>
                    ) : null}
                  </div>
                  {showEquiv ? (
                    <p className="mt-2 text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                      {t("pricingPage.yearlyEquivalent").replace(
                        "{amount}",
                        `৳${formatPrice(yearlyMonthlyEquiv, lang)}`
                      )}
                    </p>
                  ) : null}
                </div>

                <ul className="mt-6 flex-1 space-y-3.5">
                  {plan.featureKeys.map((featureKey) => (
                    <li
                      key={featureKey}
                      className="flex items-start gap-3 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80"
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          isPro
                            ? "bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
                            : "bg-krishi-sprout/20 text-krishi-leaf"
                        )}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {t(featureKey)}
                    </li>
                  ))}
                </ul>

                <Button
                  className={cn(
                    "mt-8 h-12 w-full text-base font-semibold transition-transform group-hover:translate-y-0",
                    isPro &&
                      "bg-linear-to-r from-krishi-canopy to-krishi-leaf shadow-lg shadow-krishi-canopy/25 hover:from-krishi-leaf hover:to-krishi-canopy"
                  )}
                  variant={plan.variant}
                  asChild
                >
                  <Link href={plan.href}>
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

