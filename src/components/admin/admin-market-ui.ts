import type { ContentPriceTrend } from "@/components/admin/admin-data";
import type { TranslationKey } from "@/lib/translations";

export const PRICE_TREND_LABEL: Record<ContentPriceTrend, TranslationKey> = {
  up: "admin.contentTrendUp",
  down: "admin.contentTrendDown",
  stable: "admin.contentTrendStable",
};

export function formatPriceDisplay(price: number, unit: string, lang: "bn" | "en") {
  const formatted = new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-US").format(price);
  return `৳${formatted}/${unit}`;
}
