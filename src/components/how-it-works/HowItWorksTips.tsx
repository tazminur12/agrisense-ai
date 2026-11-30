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
    <section className="border-t border-krishi-mist/60 bg-krishi-mist/15 px-4 py-16 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/20 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-10 sm:mb-12">
          <LandingSectionHeader
            badge={t("howItWorksPage.tipsBadge")}
            title={t("howItWorksPage.tipsTitle")}
            subtitle={t("howItWorksPage.tipsSubtitle")}
          />
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {tipKeys.map((key, i) => {
            const Icon = tipIcons[i] ?? Lightbulb;
            return (
              <ScrollReveal key={key} delay={i * 60}>
                <div className="flex h-full items-start gap-4 border-l-2 border-krishi-leaf/35 pl-5 py-1 dark:border-krishi-sprout/35">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-krishi-sun/15 text-krishi-soil dark:text-krishi-sun">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <p className="font-data text-[11px] font-bold uppercase tracking-[0.14em] text-krishi-leaf dark:text-krishi-sprout">
                      {t("howItWorksPage.tipLabel")} {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75 sm:text-[15px]">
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
