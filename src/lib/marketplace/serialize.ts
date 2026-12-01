import type {
  BuyerRequestRecord,
  ListingRecord,
} from "@/lib/db/marketplace";
import type {
  BuyerRequest,
  BuyerRequestStatus,
  ListingStatus,
  ProductCategory,
  ProductListing,
  Seller,
} from "@/components/marketplace/marketplace-data";
import { MEDIA } from "@/lib/images/cdn";

function splitLocation(location: string | null | undefined): {
  bn: string;
  en: string;
} {
  const value = location?.trim() || "বাংলাদেশ";
  return { bn: value, en: value };
}

export function serializeSeller(
  profile: ListingRecord["seller"],
  fallbackLocation?: { bn: string; en: string }
): Seller {
  const loc = splitLocation(profile.location);
  return {
    id: profile.id,
    name: profile.fullName?.trim() || "Seller",
    rating: 4.8,
    reviewCount: 0,
    verified: profile.verificationStatus === "verified",
    phone: profile.phone?.trim() || "",
    locationBn: fallbackLocation?.bn ?? loc.bn,
    locationEn: fallbackLocation?.en ?? loc.en,
  };
}

export function serializeListing(listing: ListingRecord): ProductListing {
  const seller = serializeSeller(listing.seller, {
    bn: listing.locationBn,
    en: listing.locationEn,
  });

  return {
    id: listing.id,
    nameBn: listing.nameBn,
    nameEn: listing.nameEn,
    category: listing.category as ProductCategory,
    cropTypeBn: listing.cropTypeBn,
    cropTypeEn: listing.cropTypeEn,
    quantity: listing.quantity,
    unitBn: listing.unitBn,
    unitEn: listing.unitEn,
    pricePerUnit: listing.pricePerUnit,
    descriptionBn: listing.descriptionBn,
    descriptionEn: listing.descriptionEn,
    images:
      listing.images.length > 0
        ? listing.images
        : [MEDIA.farmThumb(600)],
    sellerId: listing.sellerId,
    seller,
    status: listing.status as ListingStatus,
    locationBn: listing.locationBn,
    locationEn: listing.locationEn,
    createdAt: listing.createdAt.toISOString(),
  };
}

export function serializeBuyerRequest(
  request: BuyerRequestRecord
): BuyerRequest {
  return {
    id: request.id,
    productId: request.listingId,
    productNameBn: request.listing.nameBn,
    productNameEn: request.listing.nameEn,
    buyerName: request.buyerName,
    quantityWanted: request.quantityWanted,
    unitBn: request.listing.unitBn,
    unitEn: request.listing.unitEn,
    message: request.message,
    contactPhone: request.contactPhone,
    contactEmail: request.contactEmail ?? undefined,
    status: request.status as BuyerRequestStatus,
    createdAt: request.createdAt.toISOString(),
  };
}
