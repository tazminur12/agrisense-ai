"use client";

import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

interface LanguageToggleProps {
  className?: string;
  variant?: "default" | "onDark";
}

export function LanguageToggle({
  className,
  variant = "default",
}: LanguageToggleProps) {
  const { lang, setLang, t } = useLanguage();

  const toggle = () => setLang(lang === "bn" ? "en" : "bn");
  const isDark = variant === "onDark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t("common.toggleLanguage")}
      className={cn(
        "inline-flex h-9 items-center gap-0.5 rounded-full border px-1 text-sm font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
        isDark
          ? "border-white/20 bg-white/10 hover:border-white/40 focus-visible:ring-offset-krishi-canopy"
          : "border-krishi-mist bg-krishi-rice hover:border-krishi-leaf dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:focus-visible:ring-offset-krishi-dark-bg",
        className
      )}
    >
      <span
        className={cn(
          "rounded-full px-2.5 py-1 transition-colors",
          lang === "bn"
            ? "bg-krishi-canopy text-white"
            : isDark
              ? "text-white/60"
              : "text-krishi-ink/60 dark:text-krishi-dark-text/60"
        )}
      >
        বাং
      </span>
      <span
        className={cn(
          "rounded-full px-2.5 py-1 transition-colors",
          lang === "en"
            ? "bg-krishi-canopy text-white"
            : isDark
              ? "text-white/60"
              : "text-krishi-ink/60 dark:text-krishi-dark-text/60"
        )}
      >
        EN
      </span>
    </button>
  );
}
