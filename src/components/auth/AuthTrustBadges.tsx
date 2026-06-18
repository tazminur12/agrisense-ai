"use client";

import { Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

export function AuthTrustBadges() {
  const { t } = useLanguage();

  const badges = [
    { icon: ShieldCheck, label: t("auth.trustSecure") },
    { icon: Sparkles, label: t("auth.trustFree") },
    { icon: Leaf, label: t("auth.trustBangla") },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {badges.map(({ icon: Icon, label }) => (
        <span
          key={label}
          className="inline-flex items-center gap-1.5 rounded-full border border-krishi-mist bg-krishi-mist/40 px-3 py-1 text-xs font-medium text-krishi-ink/70 dark:border-krishi-dark-border dark:bg-krishi-dark-border/40 dark:text-krishi-dark-text/70"
        >
          <Icon className="h-3.5 w-3.5 text-krishi-leaf dark:text-krishi-sprout" />
          {label}
        </span>
      ))}
    </div>
  );
}
