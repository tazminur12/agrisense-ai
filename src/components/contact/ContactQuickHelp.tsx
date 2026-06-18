"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { contactQuickHelp } from "@/components/contact/contact-data";
import { useLanguage } from "@/hooks/useLanguage";

export function ContactQuickHelp() {
  const { t } = useLanguage();

  return (
    <section className="px-4 pb-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
            {contactQuickHelp.map(({ icon: Icon, titleKey, descKey, href, ctaKey }) => (
              <a
                key={titleKey}
                href={href}
                className="group flex flex-col rounded-2xl border border-krishi-mist/80 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-krishi-leaf/30 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/10 text-krishi-canopy transition-transform group-hover:scale-105 dark:text-krishi-sprout">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-bold text-krishi-ink dark:text-krishi-dark-text">
                  {t(titleKey)}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                  {t(descKey)}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-krishi-leaf dark:text-krishi-sprout">
                  {t(ctaKey)}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
