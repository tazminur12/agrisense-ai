import type { TranslationKey } from "@/lib/translations";
import type {
  DeliveryMethod,
  DeliveryStatus,
  PaymentMethod,
  PaymentStatus,
} from "@/lib/orders/serialize";

export const PAYMENT_METHOD_KEYS = {
  cod: "orders.methodCod",
  bkash: "orders.methodBkash",
  nagad: "orders.methodNagad",
  bank: "orders.methodBank",
} as const satisfies Record<PaymentMethod, TranslationKey>;

export const PAYMENT_STATUS_KEYS = {
  unpaid: "orders.payUnpaid",
  pending: "orders.payPending",
  paid: "orders.payPaid",
  failed: "orders.payFailed",
  refunded: "orders.payRefunded",
} as const satisfies Record<PaymentStatus, TranslationKey>;

export const DELIVERY_STATUS_KEYS = {
  preparing: "orders.delPreparing",
  ready: "orders.delReady",
  out_for_delivery: "orders.delOut",
  delivered: "orders.delDelivered",
  cancelled: "orders.delCancelled",
} as const satisfies Record<DeliveryStatus, TranslationKey>;

export const DELIVERY_METHOD_KEYS = {
  pickup: "orders.methodPickup",
  dropoff: "orders.methodDropoff",
} as const satisfies Record<DeliveryMethod, TranslationKey>;

export const PAYMENT_METHODS: PaymentMethod[] = [
  "cod",
  "bkash",
  "nagad",
  "bank",
];

export const PAYMENT_STATUSES: PaymentStatus[] = [
  "unpaid",
  "pending",
  "paid",
  "failed",
  "refunded",
];

export const DELIVERY_STATUSES: DeliveryStatus[] = [
  "preparing",
  "ready",
  "out_for_delivery",
  "delivered",
  "cancelled",
];

export const DELIVERY_METHODS: DeliveryMethod[] = ["pickup", "dropoff"];
