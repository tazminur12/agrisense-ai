"use client";

import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { ReviewForm } from "@/components/marketplace/ReviewForm";
import { StarRating } from "@/components/marketplace/StarRating";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useReviews } from "@/context/ReviewsContext";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber, formatShortDate } from "@/lib/format-date";

interface MarketplaceReviewsSectionProps {
  sellerId: string;
  listingId?: string;
  previewLimit?: number;
}

export function MarketplaceReviewsSection({
  sellerId,
  listingId,
  previewLimit = 3,
}: MarketplaceReviewsSectionProps) {
  const { lang, t } = useLanguage();
  const { getReviewsForSeller, getTrustSummary } = useReviews();
  const reviews = getReviewsForSeller(sellerId);
  const trust = getTrustSummary(sellerId);
  const preview = reviews.slice(0, previewLimit);

  return (
    <section
      className="space-y-5 rounded-2xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-6"
      aria-labelledby="marketplace-reviews-heading"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="marketplace-reviews-heading"
            className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text"
          >
            {t("marketplace.reviewsTitle")}
          </h2>
          <p className="mt-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {t("marketplace.reviewsSubtitle")}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <p className="font-mono text-3xl font-bold text-krishi-canopy dark:text-krishi-sprout">
            {trust.reviewCount > 0
              ? formatNumber(trust.rating, lang)
              : "—"}
          </p>
          <div>
            <StarRating rating={trust.rating} />
            <p className="mt-1 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
              {formatNumber(trust.reviewCount, lang)}{" "}
              {t("marketplace.reviewCountLabel")}
            </p>
          </div>
        </div>
      </div>

      {preview.length === 0 ? (
        <p className="rounded-xl border border-dashed border-krishi-mist px-4 py-8 text-center text-sm text-krishi-ink/60 dark:border-krishi-dark-border dark:text-krishi-dark-text/60">
          {t("marketplace.noReviewsYet")}
        </p>
      ) : (
        <ul className="space-y-3">
          {preview.map((review) => (
            <li
              key={review.id}
              className="rounded-xl border border-krishi-mist/80 p-4 dark:border-krishi-dark-border"
            >
              <div className="flex items-start gap-3">
                <Avatar className="h-10 w-10">
                  {review.reviewerAvatarUrl ? (
                    <AvatarImage src={review.reviewerAvatarUrl} alt="" />
                  ) : null}
                  <AvatarFallback className="text-xs">
                    {review.reviewerName.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-krishi-ink dark:text-krishi-dark-text">
                      {review.reviewerName}
                    </p>
                    {review.verifiedPurchase ? (
                      <Badge
                        variant="secondary"
                        className="gap-1 border-0 bg-krishi-sprout/20 text-[11px] text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
                      >
                        <BadgeCheck className="h-3 w-3" aria-hidden />
                        {t("marketplace.verifiedPurchase")}
                      </Badge>
                    ) : null}
                    <time
                      className="ml-auto font-mono text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45"
                      dateTime={review.date}
                    >
                      {formatShortDate(review.date, lang)}
                    </time>
                  </div>
                  <StarRating
                    rating={review.rating}
                    className="mt-1 scale-90 origin-left"
                  />
                  <p className="mt-2 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                    {lang === "bn" ? review.commentBn : review.commentEn}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {reviews.length > previewLimit ? (
        <Button asChild variant="outline" className="h-11 min-h-11">
          <Link href={`/profile/${sellerId}?tab=reviews`}>
            {t("marketplace.seeAllReviews").replace(
              "{count}",
              formatNumber(reviews.length, lang)
            )}
          </Link>
        </Button>
      ) : null}

      <ReviewForm sellerId={sellerId} listingId={listingId} />
    </section>
  );
}
