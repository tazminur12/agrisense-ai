"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StarRating } from "@/components/marketplace/StarRating";
import type { ProfileReview } from "@/components/profile/profile-data";
import { useLanguage } from "@/hooks/useLanguage";
import { formatShortDate } from "@/lib/format-date";

interface ProfileReviewsTabProps {
  reviews: ProfileReview[];
}

export function ProfileReviewsTab({ reviews }: ProfileReviewsTabProps) {
  const { lang, t } = useLanguage();

  if (reviews.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
          {t("profile.noReviewsTitle")}
        </p>
        <p className="mt-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {t("profile.noReviewsDesc")}
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {reviews.map((review) => (
        <li
          key={review.id}
          className="rounded-xl border border-krishi-mist p-4 dark:border-krishi-dark-border"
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
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium text-krishi-ink dark:text-krishi-dark-text">
                  {review.reviewerName}
                </p>
                <time
                  className="font-mono text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50"
                  dateTime={review.date}
                >
                  {formatShortDate(review.date, lang)}
                </time>
              </div>
              <StarRating rating={review.rating} className="mt-1 scale-90 origin-left" />
              <p className="mt-2 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                {lang === "bn" ? review.commentBn : review.commentEn}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
