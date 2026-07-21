"use client";

import { ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { faqItems } from "@/components/pricing/pricing-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLanguage } from "@/hooks/useLanguage";

export function PricingFaq() {
  const { t } = useLanguage();

  return (
    <section className="relative px-4 pb-16 sm:px-6 sm:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-krishi-mist to-transparent dark:via-krishi-dark-border"
      />
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-10">
          <LandingSectionHeader
            badge={t("pricingPage.faqBadge")}
            title={t("pricingPage.faqTitle")}
            subtitle={t("pricingPage.faqSubtitle")}
          />
        </ScrollReveal>

        <div className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-start lg:gap-10">
          <ScrollReveal className="hidden lg:block">
            <div className="rounded-2xl border border-krishi-mist/80 bg-linear-to-br from-krishi-canopy/5 via-white to-krishi-leaf/5 p-6 dark:border-krishi-dark-border dark:from-krishi-canopy/10 dark:via-krishi-dark-surface dark:to-krishi-leaf/8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:text-krishi-sprout">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-krishi-ink dark:text-krishi-dark-text">
                {t("pricingPage.guaranteeTitle")}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
                {t("pricingPage.guaranteeDesc")}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <Accordion
              type="single"
              collapsible
              className="overflow-hidden rounded-2xl border border-krishi-mist bg-white shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
            >
              {faqItems.map(({ questionKey, answerKey }, i) => (
                <AccordionItem
                  key={questionKey}
                  value={`faq-${i}`}
                  className="border-krishi-mist px-4 last:border-b-0 dark:border-krishi-dark-border sm:px-6"
                >
                  <AccordionTrigger className="gap-4 py-5 text-left text-base font-semibold leading-snug hover:no-underline [&>svg]:text-krishi-leaf">
                    <span className="font-data text-sm font-bold text-krishi-leaf/70 dark:text-krishi-sprout/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {t(questionKey)}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
                    {t(answerKey)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-5 rounded-2xl border border-krishi-mist/80 bg-krishi-sun/8 p-5 lg:hidden dark:border-krishi-dark-border dark:bg-krishi-sun/5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-krishi-soil dark:text-krishi-sun" />
                <div>
                  <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                    {t("pricingPage.guaranteeTitle")}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
                    {t("pricingPage.guaranteeDesc")}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
