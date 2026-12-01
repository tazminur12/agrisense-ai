"use client";

import { BadgeCheck, ShieldCheck } from "lucide-react";
import { StarRating } from "@/components/marketplace/StarRating";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";

interface SellerTrustBadgesProps {
  rating: number;
  reviewCount: number;
  verified?: boolean;
  className?: string;
  compact?: boolean;
}

export function SellerTrustBadges({
  rating,
  reviewCount,
  verified = false,
  className,
  compact = false,
}: SellerTrustBadgesProps) {
  const { lang, t } = useLanguage();

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <div className="flex items-center gap-1.5">
        <StarRating rating={rating} size={compact ? "sm" : "md"} />
        <span className="font-mono text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
          {formatNumber(rating, lang)}
        </span>
        {reviewCount > 0 ? (
          <span className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
            ({formatNumber(reviewCount, lang)} {t("marketplace.reviewCountLabel")})
          </span>
        ) : (
          <span className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
            {t("marketplace.noReviewsYet")}
          </span>
        )}
      </div>

      {verified ? (
        <Badge
          variant="secondary"
          className="gap-1 border-0 bg-krishi-sprout/25 text-krishi-canopy dark:bg-krishi-leaf/20 dark:text-krishi-sprout"
        >
          <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
          {t("marketplace.verifiedSeller")}
        </Badge>
      ) : (
        <Badge
          variant="outline"
          className="gap-1 border-krishi-mist text-krishi-ink/60 dark:border-krishi-dark-border dark:text-krishi-dark-text/60"
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
          {t("marketplace.trustBuilding")}
        </Badge>
      )}
    </div>
  );
}
