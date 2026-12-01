"use client";

import { Star } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  max?: number;
  className?: string;
  interactive?: boolean;
  onChange?: (value: number) => void;
  size?: "sm" | "md" | "lg";
}

const SIZE_CLASS = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-7 w-7",
} as const;

export function StarRating({
  rating,
  max = 5,
  className,
  interactive = false,
  onChange,
  size = "md",
}: StarRatingProps) {
  const { t } = useLanguage();
  const iconClass = SIZE_CLASS[size];

  if (!interactive) {
    return (
      <div
        className={cn("flex items-center gap-0.5", className)}
        aria-label={`${rating} / ${max}`}
      >
        {Array.from({ length: max }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              iconClass,
              i < Math.floor(rating)
                ? "fill-krishi-sun text-krishi-sun"
                : i < rating
                  ? "fill-krishi-sun/50 text-krishi-sun"
                  : "text-krishi-mist dark:text-krishi-dark-border"
            )}
            aria-hidden
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn("flex items-center gap-1", className)}
      role="radiogroup"
      aria-label={t("marketplace.ratingLabel")}
    >
      {Array.from({ length: max }).map((_, i) => {
        const value = i + 1;
        const selected = value <= rating;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={rating === value}
            aria-label={t("marketplace.ratingStars").replace(
              "{n}",
              String(value)
            )}
            className={cn(
              "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
              "transition-transform hover:scale-105"
            )}
            onClick={() => onChange?.(value)}
          >
            <Star
              className={cn(
                iconClass,
                selected
                  ? "fill-krishi-sun text-krishi-sun"
                  : "text-krishi-mist dark:text-krishi-dark-border"
              )}
              aria-hidden
            />
          </button>
        );
      })}
    </div>
  );
}
