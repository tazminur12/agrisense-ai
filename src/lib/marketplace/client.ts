import type {
  BuyerRequest,
  BuyerRequestStatus,
  ListingStatus,
  ProductListing,
} from "@/components/marketplace/marketplace-data";
import type { ListingFormValues } from "@/lib/marketplace-schemas";
import { isSupabaseConfigured } from "@/lib/platform-demo";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop";

export async function fetchBrowseListingsFromApi(): Promise<ProductListing[]> {
  if (!isSupabaseConfigured()) return [];

  const response = await fetch("/api/marketplace/listings", {
    credentials: "same-origin",
  });
  if (!response.ok) return [];

  const data = (await response.json()) as { listings?: ProductListing[] };
  return data.listings ?? [];
}

export async function fetchMyListingsFromApi(): Promise<ProductListing[]> {
  if (!isSupabaseConfigured()) return [];

  const response = await fetch("/api/marketplace/listings/mine", {
    credentials: "same-origin",
  });
  if (!response.ok) return [];

  const data = (await response.json()) as { listings?: ProductListing[] };
  return data.listings ?? [];
}

export async function fetchMyBuyerRequestsFromApi(): Promise<BuyerRequest[]> {
  if (!isSupabaseConfigured()) return [];

  const response = await fetch("/api/marketplace/requests", {
    credentials: "same-origin",
  });
  if (!response.ok) return [];

  const data = (await response.json()) as { requests?: BuyerRequest[] };
  return data.requests ?? [];
}

export async function uploadListingImagesOnApi(
  files: File[]
): Promise<string[]> {
  if (files.length === 0) return [];

  const urls: string[] = [];
  for (const file of files) {
    const body = new FormData();
    body.append("file", file);
    const response = await fetch("/api/marketplace/upload", {
      method: "POST",
      body,
      credentials: "same-origin",
    });
    if (!response.ok) {
      throw new Error("upload_failed");
    }
    const data = (await response.json()) as { url?: string };
    if (data.url) urls.push(data.url);
  }
  return urls;
}

export async function createListingOnApi(
  values: ListingFormValues,
  imageFiles: File[]
): Promise<ProductListing | null> {
  if (!isSupabaseConfigured()) return null;

  let images: string[] = [];
  try {
    images = await uploadListingImagesOnApi(imageFiles);
  } catch {
    images = [];
  }
  if (images.length === 0) images = [DEFAULT_IMAGE];

  const response = await fetch("/api/marketplace/listings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify({
      ...values,
      images,
      cropTypeBn: values.nameBn,
      cropTypeEn: values.nameEn,
    }),
  });

  if (!response.ok) return null;
  const data = (await response.json()) as { listing?: ProductListing };
  return data.listing ?? null;
}

export async function updateListingStatusOnApi(
  id: string,
  status: ListingStatus
): Promise<ProductListing | null> {
  if (!isSupabaseConfigured()) return null;

  const response = await fetch(`/api/marketplace/listings/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify({ status }),
  });

  if (!response.ok) return null;
  const data = (await response.json()) as { listing?: ProductListing };
  return data.listing ?? null;
}

export async function deleteListingOnApi(id: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;

  const response = await fetch(`/api/marketplace/listings/${id}`, {
    method: "DELETE",
    credentials: "same-origin",
  });
  return response.ok;
}

export async function createBuyerRequestOnApi(
  productId: string,
  data: {
    buyerName: string;
    quantityWanted: number;
    message: string;
    contactPhone: string;
    contactEmail?: string;
  }
): Promise<BuyerRequest | null> {
  if (!isSupabaseConfigured()) return null;

  const response = await fetch("/api/marketplace/requests", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify({ listingId: productId, ...data }),
  });

  if (!response.ok) return null;
  const json = (await response.json()) as { request?: BuyerRequest };
  return json.request ?? null;
}

export async function updateBuyerRequestStatusOnApi(
  id: string,
  status: BuyerRequestStatus
): Promise<BuyerRequest | null> {
  if (!isSupabaseConfigured()) return null;

  const response = await fetch(`/api/marketplace/requests/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify({ status }),
  });

  if (!response.ok) return null;
  const data = (await response.json()) as { request?: BuyerRequest };
  return data.request ?? null;
}
