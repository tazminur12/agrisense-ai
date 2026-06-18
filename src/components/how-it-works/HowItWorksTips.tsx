"use client";

import { Camera, CloudSun, Lightbulb, MessageCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { tipKeys } from "@/components/how-it-works/how-it-works-data";
import { useLanguage } from "@/hooks/useLanguage";

const tipIcons: LucideIcon[] = [Camera, CloudSun, MessageCircle, Lightbulb];

export function HowItWorksTips() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-krishi-mist/80 bg-linear-to-b from-krishi-mist/25 to-transparent px-4 py-16 dark:border-krishi-dark-border dark:from-krishi-dark-surface/25 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-10">
          <LandingSectionHeader
            badge={t("howItWorksPage.tipsBadge")}
            title={t("howItWorksPage.tipsTitle")}
            subtitle={t("howItWorksPage.tipsSubtitle")}
          />
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {tipKeys.map((key, i) => {
            const Icon = tipIcons[i] ?? Lightbulb;
            return (
              <ScrollReveal key={key} delay={i * 70}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-krishi-mist/80 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-krishi-sun/15 text-krishi-soil dark:text-krishi-sun">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-data text-xs font-bold uppercase tracking-wider text-krishi-leaf dark:text-krishi-sprout">
                      {t("howItWorksPage.tipLabel")} {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                      {t(key)}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
