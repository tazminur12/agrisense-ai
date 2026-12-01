import type { ProfileReview, RatingDistribution } from "@/components/profile/profile-data";
import { mockProfileReviews } from "@/components/profile/profile-data";

/** Shape aligned with future MarketplaceReview Prisma model */
export interface MarketplaceReview {
  id: string;
  sellerId: string;
  listingId?: string;
  reviewerName: string;
  reviewerAvatarUrl?: string;
  rating: number;
  commentBn: string;
  commentEn: string;
  date: string;
  verifiedPurchase?: boolean;
}

export interface SellerTrustSummary {
  rating: number;
  reviewCount: number;
  ratingDistribution: RatingDistribution[];
}

const STORAGE_KEY = "agrisense-marketplace-reviews";

export function flattenSeedReviews(): MarketplaceReview[] {
  const rows: MarketplaceReview[] = [];
  for (const [sellerId, reviews] of Object.entries(mockProfileReviews)) {
    for (const review of reviews) {
      rows.push(profileReviewToMarketplace(sellerId, review));
    }
  }
  return rows;
}

export function profileReviewToMarketplace(
  sellerId: string,
  review: ProfileReview
): MarketplaceReview {
  return {
    id: review.id,
    sellerId,
    reviewerName: review.reviewerName,
    reviewerAvatarUrl: review.reviewerAvatarUrl,
    rating: review.rating,
    commentBn: review.commentBn,
    commentEn: review.commentEn,
    date: review.date,
    verifiedPurchase: true,
  };
}

export function marketplaceToProfileReview(
  review: MarketplaceReview
): ProfileReview {
  return {
    id: review.id,
    reviewerName: review.reviewerName,
    reviewerAvatarUrl: review.reviewerAvatarUrl,
    rating: review.rating,
    commentBn: review.commentBn,
    commentEn: review.commentEn,
    date: review.date,
  };
}

export function aggregateSellerTrust(
  reviews: MarketplaceReview[]
): SellerTrustSummary {
  if (reviews.length === 0) {
    return {
      rating: 0,
      reviewCount: 0,
      ratingDistribution: [
        { stars: 5, count: 0 },
        { stars: 4, count: 0 },
        { stars: 3, count: 0 },
        { stars: 2, count: 0 },
        { stars: 1, count: 0 },
      ],
    };
  }

  const distribution: RatingDistribution[] = [5, 4, 3, 2, 1].map((stars) => ({
    stars: stars as 5 | 4 | 3 | 2 | 1,
    count: reviews.filter((r) => Math.round(r.rating) === stars).length,
  }));

  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  const rating = Math.round((sum / reviews.length) * 10) / 10;

  return {
    rating,
    reviewCount: reviews.length,
    ratingDistribution: distribution,
  };
}

export function loadStoredReviews(): MarketplaceReview[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as MarketplaceReview[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStoredReviews(reviews: MarketplaceReview[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  } catch {
    // quota / private mode
  }
}

export function mergeReviews(
  seed: MarketplaceReview[],
  stored: MarketplaceReview[]
): MarketplaceReview[] {
  const byId = new Map<string, MarketplaceReview>();
  for (const row of seed) byId.set(row.id, row);
  for (const row of stored) byId.set(row.id, row);
  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}
