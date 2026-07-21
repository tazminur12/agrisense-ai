"use client";

import { CreditCard, Lock, ShieldCheck, Smartphone } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";

const trustItems = [
  { icon: ShieldCheck, key: "landing.trustBar1" as const },
  { icon: Lock, key: "landing.trustBar2" as const },
  { icon: CreditCard, key: "landing.trustBar3" as const },
  { icon: Smartphone, key: "landing.trustBar4" as const },
];

export function LandingTrustBar() {
  const { t } = useLanguage();

  return (
    <section className="px-4 pb-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="rounded-2xl border border-krishi-mist/80 bg-white/80 px-4 py-5 shadow-sm backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80 sm:px-6">
            <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.14em] text-krishi-ink/45 dark:text-krishi-dark-text/45">
              {t("landing.trustBarLabel")}
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {trustItems.map(({ icon: Icon, key }) => (
                <div
                  key={key}
                  className="flex items-center gap-3 rounded-xl border border-krishi-mist/70 bg-krishi-rice/50 px-3 py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-medium text-krishi-ink/75 dark:text-krishi-dark-text/75">
                    {t(key)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
