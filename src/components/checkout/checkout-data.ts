import {
  CreditCard,
  Smartphone,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { TranslationKey } from "@/lib/translations";
import {
  PRO_MONTHLY_PRICE,
  PRO_YEARLY_PRICE,
  type BillingPeriod,
} from "@/components/pricing/pricing-data";
import {
  loadCampaigns,
  runCampaignAutomation,
  validateCampaignCode,
} from "@/components/campaigns/campaign-data";

export type CheckoutPlanId = "pro";
export type PaymentMethodId = "bkash" | "nagad" | "card";

/** @deprecated Prefer campaign engine — kept for docs/migration hints */
export const CHECKOUT_PROMO_CODE = "AGRI10";
export const CHECKOUT_PROMO_PERCENT = 10;

export const paymentMethodOptions: {
  id: PaymentMethodId;
  icon: LucideIcon;
  labelKey: TranslationKey;
}[] = [
  { id: "bkash", icon: Wallet, labelKey: "checkoutPage.methodBkash" },
  { id: "nagad", icon: Smartphone, labelKey: "checkoutPage.methodNagad" },
  { id: "card", icon: CreditCard, labelKey: "checkoutPage.methodCard" },
];

export function parseBillingPeriod(value: string | null): BillingPeriod {
  return value === "yearly" ? "yearly" : "monthly";
}

export function getCheckoutHref(billing: BillingPeriod = "monthly") {
  return `/checkout?plan=pro&billing=${billing}`;
}

export function getPlanAmount(billing: BillingPeriod) {
  return billing === "yearly" ? PRO_YEARLY_PRICE : PRO_MONTHLY_PRICE;
}

export function calcCheckoutTotals(
  billing: BillingPeriod,
  promoApplied: boolean,
  discountPercent = CHECKOUT_PROMO_PERCENT
) {
  const subtotal = getPlanAmount(billing);
  const discount = promoApplied
    ? Math.round(subtotal * (discountPercent / 100))
    : 0;
  return {
    subtotal,
    discount,
    total: Math.max(subtotal - discount, 0),
  };
}

/** Resolve a checkout promo/referral code via the campaign automation engine. */
export function resolveCheckoutPromo(rawCode: string) {
  const { campaigns } = runCampaignAutomation(loadCampaigns());
  return validateCampaignCode(rawCode, campaigns);
}
