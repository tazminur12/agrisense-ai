import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export type OrderRecord = Prisma.MarketplaceOrderGetPayload<{
  include: {
    listing: {
      select: {
        id: true;
        images: true;
        locationBn: true;
        locationEn: true;
      };
    };
  };
}>;

const orderInclude = {
  listing: {
    select: {
      id: true,
      images: true,
      locationBn: true,
      locationEn: true,
    },
  },
} satisfies Prisma.MarketplaceOrderInclude;

export interface CreateOrderInput {
  sellerId: string;
  listingId: string;
  buyerRequestId?: string | null;
  buyerName: string;
  buyerPhone: string;
  buyerEmail?: string | null;
  productNameBn: string;
  productNameEn: string;
  quantity: number;
  unitBn: string;
  unitEn: string;
  pricePerUnit: number;
  totalAmount: number;
  paymentMethod?: string;
  deliveryMethod?: string;
  deliveryAddress?: string | null;
  deliveryNote?: string | null;
}

export async function findOrdersBySeller(sellerId: string): Promise<OrderRecord[]> {
  return prisma.marketplaceOrder.findMany({
    where: { sellerId },
    include: orderInclude,
    orderBy: { createdAt: "desc" },
  });
}

export async function findOrderById(
  id: string,
  sellerId: string
): Promise<OrderRecord | null> {
  return prisma.marketplaceOrder.findFirst({
    where: { id, sellerId },
    include: orderInclude,
  });
}

export async function createOrder(input: CreateOrderInput) {
  return prisma.marketplaceOrder.create({
    data: {
      sellerId: input.sellerId,
      listingId: input.listingId,
      buyerRequestId: input.buyerRequestId ?? null,
      buyerName: input.buyerName,
      buyerPhone: input.buyerPhone,
      buyerEmail: input.buyerEmail ?? null,
      productNameBn: input.productNameBn,
      productNameEn: input.productNameEn,
      quantity: input.quantity,
      unitBn: input.unitBn,
      unitEn: input.unitEn,
      pricePerUnit: input.pricePerUnit,
      totalAmount: input.totalAmount,
      paymentMethod: input.paymentMethod ?? "cod",
      paymentStatus: "unpaid",
      deliveryStatus: "preparing",
      deliveryMethod: input.deliveryMethod ?? "dropoff",
      deliveryAddress: input.deliveryAddress ?? null,
      deliveryNote: input.deliveryNote ?? null,
    },
    include: orderInclude,
  });
}

export async function createOrderFromAcceptedRequest(requestId: string) {
  const request = await prisma.marketplaceBuyerRequest.findUnique({
    where: { id: requestId },
    include: {
      listing: true,
      order: { select: { id: true } },
    },
  });

  if (!request) throw new Error("request_not_found");
  if (request.status !== "accepted") throw new Error("request_not_accepted");
  if (request.order) {
    return prisma.marketplaceOrder.findUniqueOrThrow({
      where: { id: request.order.id },
      include: orderInclude,
    });
  }

  const totalAmount = request.quantityWanted * request.listing.pricePerUnit;

  return createOrder({
    sellerId: request.listing.sellerId,
    listingId: request.listingId,
    buyerRequestId: request.id,
    buyerName: request.buyerName,
    buyerPhone: request.contactPhone,
    buyerEmail: request.contactEmail,
    productNameBn: request.listing.nameBn,
    productNameEn: request.listing.nameEn,
    quantity: request.quantityWanted,
    unitBn: request.listing.unitBn,
    unitEn: request.listing.unitEn,
    pricePerUnit: request.listing.pricePerUnit,
    totalAmount,
    paymentMethod: "cod",
    deliveryMethod: "dropoff",
  });
}

export interface UpdateOrderInput {
  paymentMethod?: string;
  paymentStatus?: string;
  paymentTxnId?: string | null;
  paymentNote?: string | null;
  deliveryStatus?: string;
  deliveryMethod?: string;
  deliveryAddress?: string | null;
  deliveryNote?: string | null;
  scheduledAt?: Date | null;
}

export async function updateOrder(
  id: string,
  sellerId: string,
  input: UpdateOrderInput
) {
  const existing = await prisma.marketplaceOrder.findFirst({
    where: { id, sellerId },
    select: { id: true, paymentStatus: true, deliveryStatus: true },
  });
  if (!existing) throw new Error("order_not_found");

  const data: Prisma.MarketplaceOrderUpdateInput = {};

  if (input.paymentMethod !== undefined) data.paymentMethod = input.paymentMethod;
  if (input.paymentTxnId !== undefined) data.paymentTxnId = input.paymentTxnId;
  if (input.paymentNote !== undefined) data.paymentNote = input.paymentNote;
  if (input.deliveryMethod !== undefined) data.deliveryMethod = input.deliveryMethod;
  if (input.deliveryAddress !== undefined) {
    data.deliveryAddress = input.deliveryAddress;
  }
  if (input.deliveryNote !== undefined) data.deliveryNote = input.deliveryNote;
  if (input.scheduledAt !== undefined) data.scheduledAt = input.scheduledAt;

  if (input.paymentStatus !== undefined) {
    data.paymentStatus = input.paymentStatus;
    if (input.paymentStatus === "paid" && existing.paymentStatus !== "paid") {
      data.paidAt = new Date();
    }
    if (input.paymentStatus !== "paid") {
      data.paidAt = null;
    }
  }

  if (input.deliveryStatus !== undefined) {
    data.deliveryStatus = input.deliveryStatus;
    if (
      input.deliveryStatus === "delivered" &&
      existing.deliveryStatus !== "delivered"
    ) {
      data.deliveredAt = new Date();
    }
    if (input.deliveryStatus !== "delivered") {
      data.deliveredAt = null;
    }
  }

  return prisma.marketplaceOrder.update({
    where: { id },
    data,
    include: orderInclude,
  });
}
