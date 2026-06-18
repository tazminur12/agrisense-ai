"use client";

import { formatPercent } from "@/lib/format-date";
import type { Language } from "@/types";
import { cn } from "@/lib/utils";

interface ConfidenceBadgeProps {
  confidence: number;
  lang: Language;
  size?: "sm" | "lg";
  className?: string;
}

function getConfidenceColor(confidence: number) {
  if (confidence > 80) return "text-krishi-sprout";
  if (confidence >= 50) return "text-krishi-sun";
  return "text-krishi-danger";
}

function getConfidenceStroke(confidence: number) {
  if (confidence > 80) return "var(--krishi-sprout)";
  if (confidence >= 50) return "var(--krishi-sun)";
  return "var(--krishi-danger)";
}

export function ConfidenceBadge({
  confidence,
  lang,
  size = "lg",
  className,
}: ConfidenceBadgeProps) {
  const radius = size === "lg" ? 36 : 24;
  const strokeWidth = size === "lg" ? 6 : 4;
  const svgSize = size === "lg" ? 96 : 64;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (confidence / 100) * circumference;

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      role="img"
      aria-label={formatPercent(confidence, lang)}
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
          stroke={getConfidenceStroke(confidence)}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />
      </svg>
      <span
        className={cn(
          "absolute font-mono font-semibold",
          getConfidenceColor(confidence),
          size === "lg" ? "text-xl" : "text-sm"
        )}
      >
        {formatPercent(confidence, lang)}
      </span>
    </div>
  );
}
