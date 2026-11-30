"use client";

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
    <section className="border-t border-krishi-mist/60 bg-krishi-mist/15 px-4 py-16 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/20 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal className="mb-10">
          <LandingSectionHeader
            badge={t("pricingPage.faqBadge")}
            title={t("pricingPage.faqTitle")}
            subtitle={t("pricingPage.faqSubtitle")}
          />
        </ScrollReveal>

        <ScrollReveal>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map(({ questionKey, answerKey }, i) => (
              <AccordionItem
                key={questionKey}
                value={`faq-${i}`}
                className="border-krishi-mist/70 dark:border-krishi-dark-border"
              >
                <AccordionTrigger className="gap-4 py-5 text-left text-base font-semibold leading-snug hover:no-underline [&>svg]:text-krishi-leaf">
                  <span className="flex items-start gap-3">
                    <span className="font-data text-sm font-bold text-krishi-leaf/70 dark:text-krishi-sprout/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {t(questionKey)}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-5 pl-10 text-sm leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
                  {t(answerKey)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-8 border-l-2 border-krishi-sun/50 pl-5">
            <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
              {t("pricingPage.guaranteeTitle")}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
              {t("pricingPage.guaranteeDesc")}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
