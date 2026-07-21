import type { TranslationKey } from "@/lib/translations";
import type { ListingModerationStatus } from "@/types/admin";
import type { Language } from "@/types";
import { formatNumber } from "@/lib/format-date";

export const FLAG_KEYS = {
  spam: "admin.flagSpam",
  fake: "admin.flagFake",
  wrong_price: "admin.flagWrongPrice",
} as const satisfies Record<string, TranslationKey>;

export const STATUS_KEYS: Record<ListingModerationStatus, TranslationKey> = {
  pending: "admin.listingStatusPending",
  approved: "admin.listingStatusApproved",
  rejected: "admin.listingStatusRejected",
  reported: "admin.listingStatusReported",
};

export const STATUS_VARIANT: Record<
  ListingModerationStatus,
  "warning" | "success" | "danger" | "secondary"
> = {
  pending: "warning",
  approved: "success",
  rejected: "danger",
  reported: "danger",
};

export const MODERATION_ACTION_KEYS: Record<
  "submitted" | "flagged" | "approved" | "rejected" | "reviewed",
  TranslationKey
> = {
  submitted: "admin.modActionSubmitted",
  flagged: "admin.modActionFlagged",
  approved: "admin.modActionApproved",
  rejected: "admin.modActionRejected",
  reviewed: "admin.modActionReviewed",
};

export function formatListingPrice(
  price: number,
  unit: string,
  lang: Language
): string {
  return `৳${formatNumber(price, lang)}/${unit}`;
}
