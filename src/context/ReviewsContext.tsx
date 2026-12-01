"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ProfileReview } from "@/components/profile/profile-data";
import {
  aggregateSellerTrust,
  flattenSeedReviews,
  loadStoredReviews,
  marketplaceToProfileReview,
  mergeReviews,
  saveStoredReviews,
  type MarketplaceReview,
  type SellerTrustSummary,
} from "@/lib/marketplace/reviews";

type AddReviewInput = {
  sellerId: string;
  listingId?: string;
  reviewerName: string;
  rating: number;
  comment: string;
};

type ReviewsContextValue = {
  ready: boolean;
  getReviewsForSeller: (sellerId: string) => MarketplaceReview[];
  getProfileReviews: (sellerId: string) => ProfileReview[];
  getTrustSummary: (sellerId: string) => SellerTrustSummary;
  addReview: (input: AddReviewInput) => MarketplaceReview;
};

const ReviewsContext = createContext<ReviewsContextValue | null>(null);

export function ReviewsProvider({ children }: { children: ReactNode }) {
  const [reviews, setReviews] = useState<MarketplaceReview[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const seed = flattenSeedReviews();
    const stored = loadStoredReviews();
    setReviews(mergeReviews(seed, stored));
    setReady(true);
  }, []);

  const persistUserReviews = useCallback((next: MarketplaceReview[]) => {
    const seedIds = new Set(flattenSeedReviews().map((r) => r.id));
    const userOnly = next.filter((r) => !seedIds.has(r.id));
    saveStoredReviews(userOnly);
  }, []);

  const getReviewsForSeller = useCallback(
    (sellerId: string) =>
      reviews
        .filter((r) => r.sellerId === sellerId)
        .sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        ),
    [reviews]
  );

  const getProfileReviews = useCallback(
    (sellerId: string) =>
      getReviewsForSeller(sellerId).map(marketplaceToProfileReview),
    [getReviewsForSeller]
  );

  const getTrustSummary = useCallback(
    (sellerId: string) => aggregateSellerTrust(getReviewsForSeller(sellerId)),
    [getReviewsForSeller]
  );

  const addReview = useCallback(
    (input: AddReviewInput) => {
      const comment = input.comment.trim();
      const item: MarketplaceReview = {
        id: `rev-local-${Date.now()}`,
        sellerId: input.sellerId,
        listingId: input.listingId,
        reviewerName: input.reviewerName.trim() || "Buyer",
        rating: Math.min(5, Math.max(1, Math.round(input.rating))),
        commentBn: comment,
        commentEn: comment,
        date: new Date().toISOString().slice(0, 10),
        verifiedPurchase: false,
      };

      setReviews((prev) => {
        const next = [item, ...prev];
        persistUserReviews(next);
        return next;
      });

      return item;
    },
    [persistUserReviews]
  );

  const value = useMemo(
    () => ({
      ready,
      getReviewsForSeller,
      getProfileReviews,
      getTrustSummary,
      addReview,
    }),
    [ready, getReviewsForSeller, getProfileReviews, getTrustSummary, addReview]
  );

  return (
    <ReviewsContext.Provider value={value}>{children}</ReviewsContext.Provider>
  );
}

export function useReviews() {
  const ctx = useContext(ReviewsContext);
  if (!ctx) {
    throw new Error("useReviews must be used within ReviewsProvider");
  }
  return ctx;
}
