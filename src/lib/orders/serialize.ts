import type { OrderRecord } from "@/lib/db/orders";

export type PaymentMethod = "cod" | "bkash" | "nagad" | "bank";
export type PaymentStatus = "unpaid" | "pending" | "paid" | "failed" | "refunded";
export type DeliveryStatus =
  | "preparing"
  | "ready"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";
export type DeliveryMethod = "pickup" | "dropoff";

export interface MarketplaceOrder {
  id: string;
  sellerId: string;
  listingId: string;
  buyerRequestId?: string;
  buyerName: string;
  buyerPhone: string;
  buyerEmail?: string;
  productNameBn: string;
  productNameEn: string;
  quantity: number;
  unitBn: string;
  unitEn: string;
  pricePerUnit: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentTxnId?: string;
  paymentNote?: string;
  paidAt?: string;
  deliveryStatus: DeliveryStatus;
  deliveryMethod: DeliveryMethod;
  deliveryAddress?: string;
  deliveryNote?: string;
  scheduledAt?: string;
  deliveredAt?: string;
  createdAt: string;
  updatedAt: string;
  listingImage?: string;
  locationBn?: string;
  locationEn?: string;
}

export function serializeOrder(order: OrderRecord): MarketplaceOrder {
  return {
    id: order.id,
    sellerId: order.sellerId,
    listingId: order.listingId,
    buyerRequestId: order.buyerRequestId ?? undefined,
    buyerName: order.buyerName,
    buyerPhone: order.buyerPhone,
    buyerEmail: order.buyerEmail ?? undefined,
    productNameBn: order.productNameBn,
    productNameEn: order.productNameEn,
    quantity: order.quantity,
    unitBn: order.unitBn,
    unitEn: order.unitEn,
    pricePerUnit: order.pricePerUnit,
    totalAmount: order.totalAmount,
    paymentMethod: order.paymentMethod as PaymentMethod,
    paymentStatus: order.paymentStatus as PaymentStatus,
    paymentTxnId: order.paymentTxnId ?? undefined,
    paymentNote: order.paymentNote ?? undefined,
    paidAt: order.paidAt?.toISOString(),
    deliveryStatus: order.deliveryStatus as DeliveryStatus,
    deliveryMethod: order.deliveryMethod as DeliveryMethod,
    deliveryAddress: order.deliveryAddress ?? undefined,
    deliveryNote: order.deliveryNote ?? undefined,
    scheduledAt: order.scheduledAt?.toISOString(),
    deliveredAt: order.deliveredAt?.toISOString(),
    createdAt: order.createdAt.toISOString(),
    updatedAt: order.updatedAt.toISOString(),
    listingImage: order.listing.images[0],
    locationBn: order.listing.locationBn,
    locationEn: order.listing.locationEn,
  };
}
