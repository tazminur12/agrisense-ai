"use client";

import { useState } from "react";
import { BillingToggle } from "@/components/pricing/BillingToggle";
import { PricingCards } from "@/components/pricing/PricingCards";
import { PricingComparisonTable } from "@/components/pricing/PricingComparisonTable";
import { PricingFaq } from "@/components/pricing/PricingFaq";
import { PricingFinalCta } from "@/components/pricing/PricingFinalCta";
import { PricingHeader } from "@/components/pricing/PricingHeader";
import type { BillingPeriod } from "@/components/pricing/pricing-data";

export function PricingPageContent() {
  const [period, setPeriod] = useState<BillingPeriod>("monthly");

  return (
    <main className="flex flex-1 flex-col px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-6xl">
        <PricingHeader />

        <div className="mt-10">
          <BillingToggle period={period} onChange={setPeriod} />
        </div>

        <div className="mt-12">
          <PricingCards period={period} />
        </div>

        <PricingComparisonTable />
        <PricingFaq />
        <PricingFinalCta />
      </div>
    </main>
  );
}
