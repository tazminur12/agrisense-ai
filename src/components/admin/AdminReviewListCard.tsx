"use client";

import Link from "next/link";
import { ChevronRight, MapPin, Star } from "lucide-react";
import type { AdminReview } from "@/components/admin/admin-data";
import { StarRating } from "@/components/admin/admin-reviews-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function AdminReviewListCard({ review }: { review: AdminReview }) {
  const { lang, t } = useLanguage();
  const name = lang === "bn" ? review.nameBn : review.nameEn;
  const text = lang === "bn" ? review.reviewBn : review.reviewEn;
  const role = lang === "bn" ? review.roleBn : review.roleEn;
  const district = lang === "bn" ? review.districtBn : review.districtEn;

  return (
    <article className={cn(
      "overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:border-krishi-leaf/40 hover:shadow-md dark:bg-krishi-dark-surface",
      review.active ? "border-krishi-mist dark:border-krishi-dark-border" : "border-krishi-mist/60 opacity-75"
    )}>
      <div className="p-4">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-krishi-sun/20 text-sm font-semibold text-krishi-soil">{name.charAt(0)}</div>
            <div>
              <Link href={`/admin/reviews/${review.id}`} className="font-semibold hover:text-krishi-canopy">{name}</Link>
              <p className="text-xs text-krishi-ink/55">{role}</p>
            </div>
          </div>
          <StarRating rating={review.rating} size="md" />
        </div>
        <p className="line-clamp-3 text-sm leading-relaxed text-krishi-ink/70">&ldquo;{text}&rdquo;</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Badge variant={review.active ? "success" : "secondary"}>{review.active ? t("admin.active") : t("admin.inactive")}</Badge>
          {review.featured && <Badge variant="warning" className="gap-1"><Star className="h-3 w-3" />{t("admin.reviewFeatured")}</Badge>}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-krishi-mist/80 pt-3 dark:border-krishi-dark-border">
          <span className="flex items-center gap-1 text-xs text-krishi-ink/45"><MapPin className="h-3.5 w-3.5" />{district}</span>
          <div className="flex items-center gap-2">
            <span className="text-xs text-krishi-ink/45">{formatRelativeTime(review.createdAt, lang)}</span>
            <Button asChild variant="ghost" size="sm" className="h-8 gap-1 px-2">
              <Link href={`/admin/reviews/${review.id}`}>{t("admin.viewDetails")}<ChevronRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
