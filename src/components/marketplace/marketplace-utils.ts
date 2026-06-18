import type { Language } from "@/types";
import type { TranslationKey } from "@/lib/translations";
import type { ProductCategory } from "@/components/marketplace/marketplace-data";
import { formatNumber } from "@/lib/format-date";

export const CATEGORY_KEYS: Record<ProductCategory, TranslationKey> = {
  vegetables: "marketplace.catVegetables",
  fruits: "marketplace.catFruits",
  grains: "marketplace.catGrains",
  dairy: "marketplace.catDairy",
};

export const STATUS_KEYS = {
  active: "marketplace.statusActive",
  sold: "marketplace.statusSold",
  expired: "marketplace.statusExpired",
} as const satisfies Record<string, TranslationKey>;

export const REQUEST_STATUS_KEYS = {
  pending: "marketplace.requestPending",
  accepted: "marketplace.requestAccepted",
  declined: "marketplace.requestDeclined",
} as const satisfies Record<string, TranslationKey>;

export function formatPrice(
  amount: number,
  unitBn: string,
  unitEn: string,
  lang: Language
): string {
  const formatted = formatNumber(amount, lang);
  const unit = lang === "bn" ? unitBn : unitEn;
  return `৳${formatted}/${unit}`;
}

export function formatPriceSimple(amount: number, lang: Language): string {
  return `৳${formatNumber(amount, lang)}`;
}
