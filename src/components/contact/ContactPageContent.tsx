"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { contactInfo } from "@/components/contact/contact-data";
import { ContactForm } from "@/components/contact/ContactForm";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { maintenanceSocialLinks } from "@/lib/social-links";
import { useLanguage } from "@/hooks/useLanguage";
import {
  createContactSchema,
  type ContactFormValues,
} from "@/lib/contact-schemas";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  );
}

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
    <main className="flex flex-1 flex-col">
      <section className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-krishi-sun/15 via-krishi-rice to-krishi-rice dark:from-krishi-canopy/25 dark:via-krishi-dark-bg dark:to-krishi-dark-bg"
        />
        <div className="relative mx-auto max-w-6xl">
          <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl">
              {t("contactPage.heroTitle")}
            </h1>
            <p className="mt-4 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">
              {t("contactPage.heroSubtitle")}
            </p>
          </ScrollReveal>

          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <ScrollReveal>
              <ContactForm form={form} loading={loading} onSubmit={onSubmit} />
            </ScrollReveal>

            <ScrollReveal delay={100} className="space-y-6">
              <div className="rounded-xl border border-krishi-mist bg-white p-6 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-8">
                <h2 className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {t("contactPage.infoTitle")}
                </h2>
                <ul className="mt-6 space-y-5">
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-krishi-leaf" aria-hidden />
                    <div>
                      <p className="text-sm font-medium text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {t("contactPage.phoneLabel")}
                      </p>
                      <a
                        href={contactInfo.phoneHref}
                        className="text-krishi-canopy hover:text-krishi-leaf dark:text-krishi-sprout"
                      >
                        {contactInfo.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-krishi-leaf" aria-hidden />
                    <div>
                      <p className="text-sm font-medium text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {t("contactPage.emailLabel")}
                      </p>
                      <a
                        href={contactInfo.emailHref}
                        className="text-krishi-canopy hover:text-krishi-leaf dark:text-krishi-sprout"
                      >
                        {contactInfo.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-krishi-leaf" aria-hidden />
                    <div>
                      <p className="text-sm font-medium text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {t("contactPage.addressLabel")}
                      </p>
                      <p className="text-krishi-ink/85 dark:text-krishi-dark-text/85">
                        {t(contactInfo.addressKey)}
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-8 border-t border-krishi-mist pt-6 dark:border-krishi-dark-border">
                  <p className="text-sm font-medium text-krishi-ink/60 dark:text-krishi-dark-text/60">
                    {t("contactPage.socialTitle")}
                  </p>
                  <div className="mt-3 flex gap-3">
                    {maintenanceSocialLinks.map(({ href, labelKey, network }) => {
                      const Icon = network === "facebook" ? FacebookIcon : TikTokIcon;
                      return (
                        <a
                          key={network}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={t(labelKey)}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-krishi-mist text-krishi-canopy transition-colors hover:border-krishi-leaf hover:bg-krishi-mist/50 dark:border-krishi-dark-border dark:text-krishi-sprout"
                        >
                          <Icon className="h-5 w-5" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-krishi-mist dark:border-krishi-dark-border">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={contactInfo.mapImage}
                    alt={t(contactInfo.mapAltKey)}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-krishi-canopy/10" aria-hidden />
                </div>
                <p className="bg-krishi-mist/40 px-4 py-3 text-center text-xs text-krishi-ink/55 dark:bg-krishi-dark-surface dark:text-krishi-dark-text/55">
                  {t("contactPage.mapCaption")}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
