"use client";

import { Leaf } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

export function TypingIndicator() {
  const { t } = useLanguage();

  return (
    <div
      className="flex items-end gap-2"
      role="status"
      aria-live="polite"
      aria-label={t("assistant.typing")}
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
        <Leaf className="h-4 w-4 text-krishi-leaf" aria-hidden />
      </div>
      <div className="rounded-2xl rounded-bl-md border border-krishi-mist bg-white px-4 py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-2 w-2 animate-bounce rounded-full bg-krishi-leaf motion-reduce:animate-none"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
