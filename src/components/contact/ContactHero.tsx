"use client";

import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { contactInfo, contactTrustPills } from "@/components/contact/contact-data";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function ContactHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 pb-6 pt-10 sm:px-6 sm:pb-8 sm:pt-14">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(244,185,66,0.16)_0%,transparent_52%),radial-gradient(ellipse_at_bottom_right,rgba(63,140,95,0.12)_0%,transparent_48%)] dark:bg-[radial-gradient(ellipse_at_top_left,rgba(244,185,66,0.08)_0%,transparent_52%),radial-gradient(ellipse_at_bottom_right,rgba(63,140,95,0.14)_0%,transparent_48%)]"
      />

      <ScrollReveal className="relative mx-auto max-w-7xl text-center">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-krishi-leaf backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/70 dark:text-krishi-sprout">
          <MessageCircle className="h-3.5 w-3.5" />
          {t("contactPage.heroBadge")}
        </span>

        <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl lg:text-[3.2rem]">
          {t("contactPage.heroTitle")}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
          {t("contactPage.heroSubtitle")}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            asChild
            className="h-12 w-full gap-2 bg-krishi-canopy shadow-md hover:bg-krishi-leaf sm:w-auto"
          >
            <a href={contactInfo.phoneHref}>
              <Phone className="h-4 w-4" />
              {t("contactPage.heroCall")}
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild className="h-12 w-full gap-2 sm:w-auto">
            <a href={contactInfo.emailHref}>
              <Mail className="h-4 w-4" />
              {t("contactPage.heroEmail")}
            </a>
          </Button>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {contactTrustPills.map((key) => (
            <span
              key={key}
              className="inline-flex items-center rounded-full border border-krishi-mist bg-white/80 px-3.5 py-2 text-sm font-medium text-krishi-ink/80 shadow-sm backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80 dark:text-krishi-dark-text/80"
            >
              {t(key)}
            </span>
          ))}
        </div>

        <Link
          href="#contact-form"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-krishi-leaf transition-colors hover:text-krishi-canopy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-lg dark:text-krishi-sprout dark:hover:text-krishi-sprout/80"
        >
          {t("contactPage.heroFormLink")}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </ScrollReveal>
    </section>
  );
}
