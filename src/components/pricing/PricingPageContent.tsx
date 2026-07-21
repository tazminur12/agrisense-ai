"use client";

import { useState } from "react";
import { BillingToggle } from "@/components/pricing/BillingToggle";
import { PricingCards } from "@/components/pricing/PricingCards";
import { PricingComparisonTable } from "@/components/pricing/PricingComparisonTable";
import { PricingFaq } from "@/components/pricing/PricingFaq";
import { PricingFinalCta } from "@/components/pricing/PricingFinalCta";
import { PricingHero } from "@/components/pricing/PricingHero";
import { PricingQuickStats } from "@/components/pricing/PricingQuickStats";
import { PricingRoiBanner } from "@/components/pricing/PricingRoiBanner";
import { PricingTrustBar } from "@/components/pricing/PricingTrustBar";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import type { BillingPeriod } from "@/components/pricing/pricing-data";
import { useLanguage } from "@/hooks/useLanguage";

export function PricingPageContent() {
  const { t } = useLanguage();
  const [period, setPeriod] = useState<BillingPeriod>("monthly");

  return (
    <main className="flex flex-1 flex-col">
      <PricingHero />
      <PricingQuickStats />

      <section
        id="plans"
        className="relative scroll-mt-28 overflow-hidden px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(63,140,95,0.08)_0%,transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(244,185,66,0.06)_0%,transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(63,140,95,0.12)_0%,transparent_55%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-krishi-leaf/30 to-transparent"
        />

        <div className="relative mx-auto max-w-7xl">
          <ScrollReveal className="mb-12">
            <LandingSectionHeader
              badge={t("pricingPage.plansBadge")}
              title={t("pricingPage.plansTitle")}
              subtitle={t("pricingPage.plansSubtitle")}
            />
          </ScrollReveal>

          <ScrollReveal className="mb-10 flex justify-center">
            <BillingToggle period={period} onChange={setPeriod} />
          </ScrollReveal>

          <PricingCards period={period} />
        </div>
      </section>

      <PricingRoiBanner />

      <PricingComparisonTable />
      <PricingFaq />
      <PricingFinalCta />
    </main>
  );
}

