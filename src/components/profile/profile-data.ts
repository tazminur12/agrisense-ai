import type { ProductListing } from "@/components/marketplace/marketplace-data";
import {
  currentSeller,
  initialListings,
} from "@/components/marketplace/marketplace-data";
import type { UserRole } from "@/types";

export interface ProfileReview {
  id: string;
  reviewerName: string;
  reviewerAvatarUrl?: string;
  rating: number;
  commentBn: string;
  commentEn: string;
  date: string;
}

export interface RatingDistribution {
  stars: 5 | 4 | 3 | 2 | 1;
  count: number;
}

export interface PublicProfile {
  id: string;
  nameBn: string;
  nameEn: string;
  role: UserRole;
  locationBn: string;
  locationEn: string;
  avatarUrl: string;
  bannerUrl?: string;
  phone: string;
  memberSinceYear: number;
  verified: boolean;
  rating: number;
  reviewCount: number;
  ratingDistribution: RatingDistribution[];
  bioBn: string;
  bioEn: string;
  farmCount: number;
}

function daysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().split("T")[0]!;
}

export const mockProfiles: PublicProfile[] = [
  {
    id: "seller-2",
    nameBn: "ফাতেমা বেগম",
    nameEn: "Fatema Begum",
    role: "farm_owner",
    locationBn: "রাজশাহী, বাংলাদেশ",
    locationEn: "Rajshahi, Bangladesh",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=400&fit=crop",
    phone: "01823456789",
    memberSinceYear: 2024,
    verified: true,
    rating: 4.9,
    reviewCount: 47,
    ratingDistribution: [
      { stars: 5, count: 38 },
      { stars: 4, count: 7 },
      { stars: 3, count: 2 },
      { stars: 2, count: 0 },
      { stars: 1, count: 0 },
    ],
    bioBn:
      "রাজশাহীর নিজস্ব খামার থেকে সরাসরি তাজা ধান ও শস্য সরবরাহ করি। গুণগত মান ও সৎ ব্যবসায় বিশ্বাসী।",
    bioEn:
      "I supply fresh rice and grains directly from my farm in Rajshahi. Committed to quality and fair dealing.",
    farmCount: 3,
  },
  {
    id: "seller-3",
    nameBn: "আব্দুল করিম",
    nameEn: "Abdul Karim",
    role: "farmer",
    locationBn: "খুলনা, বাংলাদেশ",
    locationEn: "Khulna, Bangladesh",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&h=400&fit=crop",
    phone: "01934567890",
    memberSinceYear: 2023,
    verified: true,
    rating: 4.5,
    reviewCount: 23,
    ratingDistribution: [
      { stars: 5, count: 14 },
      { stars: 4, count: 6 },
      { stars: 3, count: 2 },
      { stars: 2, count: 1 },
      { stars: 1, count: 0 },
    ],
    bioBn:
      "খুলনার উপকূলীয় এলাকায় সবজি ও মাছ চাষ করি। বাজারে ন্যায্য দামে সরাসরি বিক্রি করি।",
    bioEn:
      "I grow vegetables and fish in coastal Khulna. I sell directly at fair market prices.",
    farmCount: 1,
  },
  {
    id: "seller-me",
    nameBn: "রহিম উদ্দিন",
    nameEn: "Rahim Uddin",
    role: "farmer",
    locationBn: "টাঙ্গাইল, ঢাকা",
    locationEn: "Tangail, Dhaka",
    avatarUrl:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop",
    phone: currentSeller.phone,
    memberSinceYear: 2025,
    verified: false,
    rating: 4.7,
    reviewCount: 12,
    ratingDistribution: [
      { stars: 5, count: 8 },
      { stars: 4, count: 3 },
      { stars: 3, count: 1 },
      { stars: 2, count: 0 },
      { stars: 1, count: 0 },
    ],
    bioBn: "টাঙ্গাইলের উত্তর মাঠ থেকে তাজা ফসল বিক্রি করি।",
    bioEn: "Selling fresh produce from my North Field farm in Tangail.",
    farmCount: 2,
  },
  {
    id: "user-expert-1",
    nameBn: "ড. সালমা আক্তার",
    nameEn: "Dr. Salma Akter",
    role: "expert",
    locationBn: "ঢাকা, বাংলাদেশ",
    locationEn: "Dhaka, Bangladesh",
    avatarUrl:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop",
    phone: "01612345678",
    memberSinceYear: 2022,
    verified: true,
    rating: 4.8,
    reviewCount: 31,
    ratingDistribution: [
      { stars: 5, count: 25 },
      { stars: 4, count: 5 },
      { stars: 3, count: 1 },
      { stars: 2, count: 0 },
      { stars: 1, count: 0 },
    ],
    bioBn:
      "কৃষি বিশ্ববিদ্যালয় থেকে পিএইচডি। ১৫ বছর ধরে কৃষকদের ফসল ও মাটি সংক্রান্ত পরামর্শ দিচ্ছি।",
    bioEn:
      "PhD in agriculture. Advising farmers on crops and soil for over 15 years.",
    farmCount: 0,
  },
];

export const mockProfileReviews: Record<string, ProfileReview[]> = {
  "seller-2": [
    {
      id: "rev-1",
      reviewerName: "কামাল হোসেন",
      rating: 5,
      commentBn: "ধানের মান অসাধারণ, সময়মতো ডেলিভারি। আবার কিনব।",
      commentEn: "Excellent rice quality, on-time delivery. Will buy again.",
      date: daysAgo(4),
    },
    {
      id: "rev-2",
      reviewerName: "নাসির উদ্দিন",
      rating: 5,
      commentBn: "বিশ্বস্ত বিক্রেতা, দামও যুক্তিসঙ্গত।",
      commentEn: "Trustworthy seller, fair pricing.",
      date: daysAgo(18),
    },
    {
      id: "rev-3",
      reviewerName: "রুবিনা খাতুন",
      rating: 4,
      commentBn: "ভালো পণ্য, যোগাযোগে একটু দেরি হয়েছিল।",
      commentEn: "Good product, slight delay in communication.",
      date: daysAgo(32),
    },
  ],
  "seller-3": [
    {
      id: "rev-4",
      reviewerName: "মো. সোহেল",
      rating: 5,
      commentBn: "টমেটো খুব তাজা ছিল।",
      commentEn: "Tomatoes were very fresh.",
      date: daysAgo(7),
    },
    {
      id: "rev-5",
      reviewerName: "আয়েশা সিদ্দিকা",
      rating: 4,
      commentBn: "মোটামুটি ভালো অভিজ্ঞতা।",
      commentEn: "Overall good experience.",
      date: daysAgo(21),
    },
  ],
  "seller-me": [
    {
      id: "rev-6",
      reviewerName: "জাহিদুল ইসলাম",
      rating: 5,
      commentBn: "সরাসরি খামার থেকে — ভালো লাগলো।",
      commentEn: "Direct from farm — loved it.",
      date: daysAgo(10),
    },
  ],
  "user-expert-1": [],
};

export function getProfileById(userId: string): PublicProfile | undefined {
  return mockProfiles.find((p) => p.id === userId);
}

export function getListingsForUser(userId: string): ProductListing[] {
  return initialListings.filter(
    (l) => l.sellerId === userId && l.status === "active"
  );
}

export function getReviewsForUser(userId: string): ProfileReview[] {
  return mockProfileReviews[userId] ?? [];
}

/** Build a minimal profile from marketplace seller if no full profile exists */
export function profileFromSellerId(sellerId: string): PublicProfile | undefined {
  const existing = getProfileById(sellerId);
  if (existing) return existing;

  const listing = initialListings.find((l) => l.sellerId === sellerId);
  const seller = listing?.seller ?? (sellerId === currentSeller.id ? currentSeller : undefined);

  if (!seller) return undefined;

  return {
    id: seller.id,
    nameBn: seller.name,
    nameEn: seller.name,
    role: "farmer",
    locationBn: seller.locationBn,
    locationEn: seller.locationEn,
    avatarUrl:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop",
    phone: seller.phone,
    memberSinceYear: 2024,
    verified: seller.verified,
    rating: seller.rating,
    reviewCount: seller.reviewCount,
    ratingDistribution: [],
    bioBn: "",
    bioEn: "",
    farmCount: 0,
  };
}
