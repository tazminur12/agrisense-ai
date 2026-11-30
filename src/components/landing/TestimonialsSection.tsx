"use client";

import { Quote, Star } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { testimonialItems } from "@/components/landing/landing-data";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useLanguage } from "@/hooks/useLanguage";

function StarRating() {
  return (
    <div className="flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-krishi-sun text-krishi-sun" />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(27,77,62,0.06)_0%,transparent_55%)] dark:bg-[radial-gradient(ellipse_at_50%_100%,rgba(63,140,95,0.1)_0%,transparent_55%)]"
      />
      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal className="mb-12">
          <LandingSectionHeader
            badge={t("landing.testimonialsBadge")}
            title={t("landing.testimonialsTitle")}
            subtitle={t("landing.testimonialsSubtitle")}
          />
        </ScrollReveal>

        <ScrollReveal className="mb-10 flex justify-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-krishi-mist bg-white px-5 py-2.5 shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            <StarRating />
            <span className="font-data text-lg font-bold text-krishi-canopy dark:text-krishi-sprout">
              {t("landing.ratingValue")}
            </span>
            <span className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("landing.ratingLabel")}
            </span>
          </div>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonialItems.map(
            ({ quoteKey, nameKey, locationKey, initials }, i) => (
              <ScrollReveal key={quoteKey} delay={i * 100}>
                <blockquote className="relative flex h-full flex-col rounded-2xl border border-krishi-mist/80 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-krishi-canopy/5 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:hover:shadow-krishi-leaf/5">
                  <Quote
                    className="absolute right-5 top-5 h-8 w-8 text-krishi-leaf/15 dark:text-krishi-sprout/15"
                    aria-hidden
                  />
                  <StarRating />
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                    &ldquo;{t(quoteKey)}&rdquo;
                  </p>
                  <footer className="mt-6 flex items-center gap-3 border-t border-krishi-mist pt-4 dark:border-krishi-dark-border">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-linear-to-br from-krishi-canopy/15 to-krishi-leaf/20 font-semibold text-krishi-canopy dark:from-krishi-leaf/20 dark:to-krishi-sprout/15 dark:text-krishi-sprout">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <cite className="not-italic font-semibold text-krishi-ink dark:text-krishi-dark-text">
                        {t(nameKey)}
                      </cite>
                      <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {t(locationKey)}
                      </p>
                    </div>
                  </footer>
                </blockquote>
              </ScrollReveal>
            )
          )}
        </div>
      </div>
    </section>
  );
}
