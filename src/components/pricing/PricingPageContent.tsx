"use client";

import { useState } from "react";
import { BillingToggle } from "@/components/pricing/BillingToggle";
import { PricingCards } from "@/components/pricing/PricingCards";
import { PricingComparisonTable } from "@/components/pricing/PricingComparisonTable";
import { PricingFaq } from "@/components/pricing/PricingFaq";
import { PricingFinalCta } from "@/components/pricing/PricingFinalCta";
import { PricingHero } from "@/components/pricing/PricingHero";
import { PricingQuickStats } from "@/components/pricing/PricingQuickStats";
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
      <PricingTrustBar />

      <section
        id="plans"
        className="scroll-mt-28 px-4 py-12 sm:px-6 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-10">
            <LandingSectionHeader
              badge={t("pricingPage.plansBadge")}
              title={t("pricingPage.plansTitle")}
              subtitle={t("pricingPage.plansSubtitle")}
            />
          </ScrollReveal>

          <BillingToggle period={period} onChange={setPeriod} />

          <div className="mt-10">
            <PricingCards period={period} />
          </div>
        </div>
      </section>

      <PricingComparisonTable />
      <PricingFaq />
      <PricingFinalCta />
    </main>
  );
}
