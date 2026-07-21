import type { TranslationKey } from "@/lib/translations";

export const SUBSCRIPTION_STATUS_KEYS: Record<
  "active" | "failed" | "cancelled",
  TranslationKey
> = {
  active: "admin.billingStatusActive",
  failed: "admin.billingStatusFailed",
  cancelled: "admin.billingStatusCancelled",
};

export const SUBSCRIPTION_STATUS_VARIANT: Record<
  "active" | "failed" | "cancelled",
  "success" | "danger" | "secondary"
> = {
  active: "success",
  failed: "danger",
  cancelled: "secondary",
};

export const PAYMENT_METHOD_KEYS: Record<
  "bkash" | "nagad" | "card" | "bank",
  TranslationKey
> = {
  bkash: "admin.paymentBkash",
  nagad: "admin.paymentNagad",
  card: "admin.paymentCard",
  bank: "admin.paymentBank",
};

export function formatBdt(amount: number, formatted: string): string {
  return `৳${formatted}`;
}
