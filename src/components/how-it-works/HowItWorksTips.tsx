"use client";

import { Lightbulb } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { tipKeys } from "@/components/how-it-works/how-it-works-data";
import { useLanguage } from "@/hooks/useLanguage";

export function HowItWorksTips() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-krishi-mist px-4 py-16 dark:border-krishi-dark-border sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal className="mb-8 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-3xl">
            {t("howItWorksPage.tipsTitle")}
          </h2>
        </ScrollReveal>

        <ScrollReveal>
          <ul className="space-y-4">
            {tipKeys.map((key, i) => (
              <li
                key={key}
                className="flex items-start gap-4 rounded-xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-krishi-sun/20 text-krishi-soil dark:text-krishi-sun">
                  <Lightbulb className="h-4 w-4" />
                </div>
                <p className="pt-1.5 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                  <span className="mr-2 font-mono font-bold text-krishi-leaf">
                    {i + 1}.
                  </span>
                  {t(key)}
                </p>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
