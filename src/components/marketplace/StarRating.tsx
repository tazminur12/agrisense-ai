"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  max?: number;
  className?: string;
}

export function StarRating({ rating, max = 5, className }: StarRatingProps) {
  return (
    <div className={cn("flex items-center gap-0.5", className)} aria-label={`${rating} / ${max}`}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "h-4 w-4",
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
