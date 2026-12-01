"use client";

import { Star } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { testimonialItems } from "@/components/landing/landing-data";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

function StarRating({ className }: { className?: string }) {
  return (
    <div className={cn("flex gap-0.5", className)} aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-krishi-sun text-krishi-sun" />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const { lang, t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(244,185,66,0.08)_0%,transparent_40%),radial-gradient(ellipse_at_80%_100%,rgba(27,77,62,0.07)_0%,transparent_50%)] dark:bg-[radial-gradient(ellipse_at_20%_0%,rgba(244,185,66,0.06)_0%,transparent_40%),radial-gradient(ellipse_at_80%_100%,rgba(63,140,95,0.1)_0%,transparent_50%)]"
      />
      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal className="mb-10">
          <LandingSectionHeader
            badge={t("landing.testimonialsBadge")}
            title={t("landing.testimonialsTitle")}
            subtitle={t("landing.testimonialsSubtitle")}
          />
        </ScrollReveal>

        <ScrollReveal className="mb-12 flex justify-center">
          <div className="inline-flex items-center gap-3 border-y border-krishi-mist py-3 dark:border-krishi-dark-border">
            <StarRating />
            <span className="font-data text-lg font-bold text-krishi-canopy dark:text-krishi-sprout">
              {t("landing.ratingValue")}
            </span>
            <span className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("landing.ratingLabel")}
            </span>
          </div>
        </ScrollReveal>

        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {testimonialItems.map(
            ({ quoteKey, nameKey, locationKey, cropKey, initials }, i) => (
              <ScrollReveal key={quoteKey} delay={i * 90}>
                <figure className="relative h-full border-l-2 border-krishi-leaf/50 pl-5 dark:border-krishi-sprout/40">
                  <StarRating className="mb-4" />
                  <blockquote
                    className={cn(
                      "text-base leading-relaxed text-krishi-ink dark:text-krishi-dark-text sm:text-[1.05rem]",
                      lang === "bn" ? "font-display-bn" : "font-display-en"
                    )}
                  >
                    &ldquo;{t(quoteKey)}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-krishi-canopy/10 font-semibold text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
                      aria-hidden
                    >
                      {initials}
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                        {t(nameKey)}
                      </p>
                      <p className="text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                        {t(locationKey)}
                        <span className="mx-1.5 text-krishi-ink/25 dark:text-krishi-dark-text/25">
                          ·
                        </span>
                        {t(cropKey)}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </ScrollReveal>
            )
          )}
        </div>
      </div>
    </section>
  );
}
