"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
  rating,
  max = 5,
  size = "sm",
}: {
  rating: number;
  max?: number;
  size?: "sm" | "md";
}) {
  const iconClass = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating}/${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <Star
          key={i}
          className={cn(
            iconClass,
            i < rating
              ? "fill-krishi-sun text-krishi-sun"
              : "fill-transparent text-krishi-mist dark:text-krishi-dark-border"
          )}
        />
      ))}
    </div>
  );
}
