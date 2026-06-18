"use client";

import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function FontWrapper({ children }: { children: React.ReactNode }) {
  const { lang } = useLanguage();

  return (
    <div
      className={cn(
        "flex min-h-full flex-1 flex-col",
        lang === "bn" ? "font-bengali" : "font-inter"
      )}
    >
      {children}
    </div>
  );
}
