"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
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
    <section className="mt-20">
      <ScrollReveal className="mx-auto mb-8 max-w-2xl text-center">
        <h2 className="text-2xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-3xl">
          {t("pricingPage.faqTitle")}
        </h2>
      </ScrollReveal>

      <ScrollReveal>
        <Accordion
          type="single"
          collapsible
          className="mx-auto max-w-3xl rounded-xl border border-krishi-mist bg-white px-6 dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
        >
          {faqItems.map(({ questionKey, answerKey }, i) => (
            <AccordionItem key={questionKey} value={`faq-${i}`}>
              <AccordionTrigger className="text-base">
                {t(questionKey)}
              </AccordionTrigger>
              <AccordionContent>{t(answerKey)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </ScrollReveal>
    </section>
  );
}
