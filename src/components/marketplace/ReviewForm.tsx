"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StarRating } from "@/components/marketplace/StarRating";
import { useLanguage } from "@/hooks/useLanguage";
import { useReviews } from "@/context/ReviewsContext";
import { toast } from "sonner";

interface ReviewFormProps {
  sellerId: string;
  listingId?: string;
  onSubmitted?: () => void;
}

export function ReviewForm({
  sellerId,
  listingId,
  onSubmitted,
}: ReviewFormProps) {
  const { t } = useLanguage();
  const { addReview } = useReviews();
  const [rating, setRating] = useState(0);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (rating < 1) {
      toast.error(t("marketplace.errorRatingRequired"));
      return;
    }
    if (!name.trim()) {
      toast.error(t("marketplace.errorReviewerName"));
      return;
    }
    if (!comment.trim()) {
      toast.error(t("marketplace.errorReviewComment"));
      return;
    }

    setSubmitting(true);
    try {
      addReview({
        sellerId,
        listingId,
        reviewerName: name,
        rating,
        comment,
      });
      toast.success(t("marketplace.reviewSubmitted"));
      setRating(0);
      setName("");
      setComment("");
      onSubmitted?.();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-krishi-mist bg-krishi-rice/60 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40 sm:p-5"
    >
      <div>
        <h3 className="text-base font-semibold text-krishi-ink dark:text-krishi-dark-text">
          {t("marketplace.writeReview")}
        </h3>
        <p className="mt-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {t("marketplace.writeReviewHint")}
        </p>
      </div>

      <div className="space-y-2">
        <Label>{t("marketplace.yourRating")}</Label>
        <StarRating
          rating={rating}
          interactive
          size="lg"
          onChange={setRating}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={`review-name-${sellerId}`}>
          {t("marketplace.reviewerName")}
        </Label>
        <Input
          id={`review-name-${sellerId}`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t("marketplace.reviewerNamePlaceholder")}
          className="h-11"
          maxLength={80}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={`review-comment-${sellerId}`}>
          {t("marketplace.reviewComment")}
        </Label>
        <Textarea
          id={`review-comment-${sellerId}`}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder={t("marketplace.reviewCommentPlaceholder")}
          rows={4}
          maxLength={500}
          className="min-h-[96px] resize-y"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="h-11 min-h-11 w-full sm:w-auto"
        disabled={submitting}
      >
        {t("marketplace.submitReview")}
      </Button>
    </form>
  );
}
