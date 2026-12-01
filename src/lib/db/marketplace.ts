import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export const listingWithSeller = {
  seller: {
    select: {
      id: true,
      fullName: true,
      phone: true,
      location: true,
      avatarUrl: true,
      verificationStatus: true,
    },
  },
} satisfies Prisma.MarketplaceListingInclude;

export type ListingRecord = Prisma.MarketplaceListingGetPayload<{
  include: typeof listingWithSeller;
}>;

export type BuyerRequestRecord = Prisma.MarketplaceBuyerRequestGetPayload<{
  include: {
    listing: {
      select: {
        id: true;
        nameBn: true;
        nameEn: true;
        unitBn: true;
        unitEn: true;
        sellerId: true;
      };
    };
  };
}>;

export interface CreateListingInput {
  sellerId: string;
  nameBn: string;
  nameEn: string;
  category: string;
  cropTypeBn: string;
  cropTypeEn: string;
  quantity: number;
  unitBn: string;
  unitEn: string;
  pricePerUnit: number;
  descriptionBn: string;
  descriptionEn: string;
  images: string[];
  locationBn: string;
  locationEn: string;
}

export async function findActiveListings(): Promise<ListingRecord[]> {
  return prisma.marketplaceListing.findMany({
    where: { status: "active" },
    include: listingWithSeller,
    orderBy: { createdAt: "desc" },
  });
}

export async function findListingsBySeller(
  sellerId: string
): Promise<ListingRecord[]> {
  return prisma.marketplaceListing.findMany({
    where: { sellerId },
    include: listingWithSeller,
    orderBy: { createdAt: "desc" },
  });
}

export async function findListingById(
  id: string
): Promise<ListingRecord | null> {
  return prisma.marketplaceListing.findUnique({
    where: { id },
    include: listingWithSeller,
  });
}

export async function createListing(input: CreateListingInput) {
  return prisma.marketplaceListing.create({
    data: {
      sellerId: input.sellerId,
      nameBn: input.nameBn,
      nameEn: input.nameEn,
      category: input.category,
      cropTypeBn: input.cropTypeBn,
      cropTypeEn: input.cropTypeEn,
      quantity: input.quantity,
      unitBn: input.unitBn,
      unitEn: input.unitEn,
      pricePerUnit: input.pricePerUnit,
      descriptionBn: input.descriptionBn,
      descriptionEn: input.descriptionEn,
      images: input.images,
      locationBn: input.locationBn,
      locationEn: input.locationEn,
      status: "active",
    },
    include: listingWithSeller,
  });
}

export async function updateListingStatus(
  id: string,
  sellerId: string,
  status: string
) {
  const existing = await prisma.marketplaceListing.findFirst({
    where: { id, sellerId },
    select: { id: true },
  });
  if (!existing) throw new Error("listing_not_found");

  return prisma.marketplaceListing.update({
    where: { id },
    data: {
      status,
      quantity: status === "sold" ? 0 : undefined,
    },
    include: listingWithSeller,
  });
}

export async function deleteListing(id: string, sellerId: string) {
  const result = await prisma.marketplaceListing.deleteMany({
    where: { id, sellerId },
  });
  if (result.count === 0) throw new Error("listing_not_found");
}

export async function findBuyerRequestsForSeller(
  sellerId: string
): Promise<BuyerRequestRecord[]> {
  return prisma.marketplaceBuyerRequest.findMany({
    where: { listing: { sellerId } },
    include: {
      listing: {
        select: {
          id: true,
          nameBn: true,
          nameEn: true,
          unitBn: true,
          unitEn: true,
          sellerId: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function createBuyerRequest(input: {
  listingId: string;
  buyerUserId?: string | null;
  buyerName: string;
  quantityWanted: number;
  message: string;
  contactPhone: string;
  contactEmail?: string | null;
}) {
  const listing = await prisma.marketplaceListing.findFirst({
    where: { id: input.listingId, status: "active" },
    select: { id: true },
  });
  if (!listing) throw new Error("listing_not_found");

  return prisma.marketplaceBuyerRequest.create({
    data: {
      listingId: input.listingId,
      buyerUserId: input.buyerUserId ?? null,
      buyerName: input.buyerName,
      quantityWanted: input.quantityWanted,
      message: input.message,
      contactPhone: input.contactPhone,
      contactEmail: input.contactEmail ?? null,
      status: "pending",
    },
    include: {
      listing: {
        select: {
          id: true,
          nameBn: true,
          nameEn: true,
          unitBn: true,
          unitEn: true,
          sellerId: true,
        },
      },
    },
  });
}

export async function updateBuyerRequestStatus(
  id: string,
  sellerId: string,
  status: string
) {
  const existing = await prisma.marketplaceBuyerRequest.findFirst({
    where: { id, listing: { sellerId } },
    select: { id: true },
  });
  if (!existing) throw new Error("request_not_found");

  return prisma.marketplaceBuyerRequest.update({
    where: { id },
    data: { status },
    include: {
      listing: {
        select: {
          id: true,
          nameBn: true,
          nameEn: true,
          unitBn: true,
          unitEn: true,
          sellerId: true,
        },
      },
    },
  });
}
