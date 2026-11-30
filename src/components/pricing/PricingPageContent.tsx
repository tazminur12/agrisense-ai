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
    <main className="flex flex-1 flex-col overflow-x-hidden">
      <PricingHero />
      <PricingQuickStats />

      <section
        id="plans"
        className="relative scroll-mt-28 px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16"
      >
        <div className="relative mx-auto max-w-7xl">
          <ScrollReveal className="mb-10 sm:mb-12">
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

      <PricingTrustBar />
      <PricingRoiBanner />
      <PricingComparisonTable />
      <PricingFaq />
      <PricingFinalCta />
    </main>
  );
}
