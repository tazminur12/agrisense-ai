"use client";

import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { contactQuickHelp } from "@/components/contact/contact-data";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function ContactQuickHelp() {
  const { lang, t } = useLanguage();

  return (
    <section className="px-4 pb-4 pt-10 sm:px-6 sm:pt-14">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-3 sm:gap-8">
            {contactQuickHelp.map(({ icon: Icon, titleKey, descKey, href, ctaKey }) => (
              <a
                key={titleKey}
                href={href}
                className="group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-krishi-canopy/8 text-krishi-canopy dark:bg-krishi-leaf/10 dark:text-krishi-sprout">
                  <Icon className="h-5 w-5" />
                </div>
                <h3
                  className={cn(
                    "mt-4 text-base font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text",
                    lang === "bn" ? "font-display-bn" : undefined
                  )}
                >
                  {t(titleKey)}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-krishi-ink/60 dark:text-krishi-dark-text/60">
                  {t(descKey)}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-krishi-leaf dark:text-krishi-sprout">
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
