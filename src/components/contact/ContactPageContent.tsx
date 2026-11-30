"use client";

import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ContactCta } from "@/components/contact/ContactCta";
import { ContactFaq } from "@/components/contact/ContactFaq";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactInfoPanel } from "@/components/contact/ContactInfoPanel";
import { ContactQuickHelp } from "@/components/contact/ContactQuickHelp";
import { ContactStats } from "@/components/contact/ContactStats";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { useLanguage } from "@/hooks/useLanguage";
import {
  createContactSchema,
  type ContactFormValues,
} from "@/lib/contact-schemas";

export function ContactPageContent() {
  const { t, lang } = useLanguage();
  const [loading, setLoading] = useState(false);

  const schema = useMemo(() => createContactSchema(t), [lang, t]);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  useEffect(() => {
    if (form.formState.isSubmitted) {
      form.trigger();
    }
  }, [lang, form]);

  async function onSubmit(_values: ContactFormValues) {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 900));
      toast.success(t("contactPage.toastSuccess"));
      form.reset();
    } catch {
      toast.error(t("contactPage.toastError"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex flex-1 flex-col overflow-x-hidden">
      <ContactHero />
      <ContactStats />
      <ContactQuickHelp />

      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-10 sm:mb-12">
            <LandingSectionHeader
              badge={t("contactPage.sectionBadge")}
              title={t("contactPage.sectionTitle")}
              subtitle={t("contactPage.sectionSubtitle")}
            />
          </ScrollReveal>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14">
            <ScrollReveal>
              <ContactForm form={form} loading={loading} onSubmit={onSubmit} />
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <ContactInfoPanel />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <ContactFaq />
      <ContactCta />
    </main>
  );
}
