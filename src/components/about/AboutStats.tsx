"use client";

import { aboutStats } from "@/components/about/about-data";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";

export function AboutStats() {
  const { t } = useLanguage();

  return (
    <section className="bg-krishi-canopy px-4 py-14 text-white dark:bg-[#0a1510] sm:px-6 sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-3">
        {aboutStats.map(({ valueKey, labelKey }, i) => (
          <ScrollReveal key={labelKey} delay={i * 80} className="text-center">
            <p className="font-mono text-4xl font-bold text-krishi-sun sm:text-5xl">
              {t(valueKey)}
            </p>
            <p className="mt-2 text-sm font-medium text-white/80 sm:text-base">
              {t(labelKey)}
            </p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
