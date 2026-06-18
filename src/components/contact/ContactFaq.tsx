"use client";

import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { contactFaqItems } from "@/components/contact/contact-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLanguage } from "@/hooks/useLanguage";

export function ContactFaq() {
  const { t } = useLanguage();

  return (
    <section className="px-4 pb-16 sm:px-6 sm:pb-20">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal className="mb-10">
          <LandingSectionHeader
            badge={t("contactPage.faqBadge")}
            title={t("contactPage.faqTitle")}
            subtitle={t("contactPage.faqSubtitle")}
          />
        </ScrollReveal>

        <ScrollReveal>
          <Accordion
            type="single"
            collapsible
            className="rounded-2xl border border-krishi-mist bg-white px-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:px-6"
          >
            {contactFaqItems.map(({ questionKey, answerKey }, i) => (
              <AccordionItem key={questionKey} value={`contact-faq-${i}`}>
                <AccordionTrigger className="py-5 text-left text-base font-semibold leading-snug hover:no-underline">
                  {t(questionKey)}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
                  {t(answerKey)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>
  );
}
