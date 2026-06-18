"use client";

import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      position="top-center"
      toastOptions={{
        classNames: {
          toast:
            "rounded-xl border border-krishi-mist bg-white text-krishi-ink shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text",
          success: "border-krishi-sprout/50",
          error: "border-krishi-danger/50",
        },
      }}
    />
  );
}
