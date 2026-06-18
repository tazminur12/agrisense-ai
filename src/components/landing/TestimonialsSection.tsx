"use client";

import { Star } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { testimonialItems } from "@/components/landing/landing-data";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useLanguage } from "@/hooks/useLanguage";

function StarRating() {
  return (
    <div className="flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="h-4 w-4 fill-krishi-sun text-krishi-sun"
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-4xl">
            {t("landing.testimonialsTitle")}
          </h2>
          <p className="mt-4 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("landing.testimonialsSubtitle")}
          </p>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonialItems.map(
            ({ quoteKey, nameKey, locationKey, initials }, i) => (
              <ScrollReveal key={quoteKey} delay={i * 100}>
                <blockquote className="flex h-full flex-col rounded-xl border border-krishi-mist bg-white p-6 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                  <StarRating />
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                    &ldquo;{t(quoteKey)}&rdquo;
                  </p>
                  <footer className="mt-6 flex items-center gap-3 border-t border-krishi-mist pt-4 dark:border-krishi-dark-border">
                    <Avatar>
                      <AvatarFallback className="bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/20 dark:text-krishi-sprout">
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
