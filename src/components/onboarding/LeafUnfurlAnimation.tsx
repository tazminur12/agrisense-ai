"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function LeafUnfurlAnimation({ className }: { className?: string }) {
  return (
    <div
      className={cn("relative flex h-24 w-24 items-center justify-center", className)}
      aria-hidden
    >
      <span
        className={cn(
          "absolute inset-0 rounded-full border-2 border-krishi-sprout/40",
          "animate-ping motion-reduce:animate-none"
        )}
      />
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-krishi-sprout/20 dark:bg-krishi-leaf/15">
        <svg viewBox="0 0 48 48" className="h-12 w-12 motion-safe:animate-[unfurl_1.2s_ease-out_forwards]">
          <path
            d="M24 40 C24 40 8 32 8 18 C8 10 16 6 24 8 C32 6 40 10 40 18 C40 32 24 40 24 40Z"
            fill="var(--krishi-leaf)"
            opacity="0.9"
            className="origin-bottom motion-safe:animate-[unfurl_1.2s_ease-out_forwards]"
          />
          <path
            d="M24 40 L24 16"
            stroke="var(--krishi-canopy)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <Check className="absolute h-7 w-7 text-krishi-canopy dark:text-krishi-sprout motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in motion-safe:duration-500 motion-safe:delay-700" />
      </div>
    </div>
  );
}
