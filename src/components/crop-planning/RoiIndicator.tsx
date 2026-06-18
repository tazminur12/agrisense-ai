"use client";

import { formatPercent } from "@/lib/format-date";
import type { Language } from "@/types";
import { cn } from "@/lib/utils";

interface RoiIndicatorProps {
  roi: number;
  lang: Language;
  size?: "sm" | "md";
  className?: string;
}

export function RoiIndicator({
  roi,
  lang,
  size = "sm",
  className,
}: RoiIndicatorProps) {
  const radius = size === "md" ? 28 : 20;
  const strokeWidth = size === "md" ? 5 : 4;
  const svgSize = size === "md" ? 72 : 52;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(roi, 100);
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      role="img"
      aria-label={`ROI ${formatPercent(roi, lang)}`}
    >
      <svg width={svgSize} height={svgSize} className="-rotate-90">
        <circle
          cx={svgSize / 2}
          cy={svgSize / 2}
          r={radius}
          fill="none"
          stroke="var(--krishi-mist)"
          strokeWidth={strokeWidth}
          className="dark:stroke-krishi-dark-border"
        />
        <circle
          cx={svgSize / 2}
          cy={svgSize / 2}
          r={radius}
          fill="none"
          stroke="var(--krishi-sprout)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />
      </svg>
      <span
        className={cn(
          "absolute font-mono font-semibold text-krishi-sprout",
          size === "md" ? "text-sm" : "text-[10px]"
        )}
      >
        {formatPercent(roi, lang)}
      </span>
    </div>
  );
}
