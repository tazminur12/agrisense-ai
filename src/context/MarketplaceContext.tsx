"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CURRENT_SELLER_ID,
  currentSeller,
  initialBuyerRequests,
  initialListings,
  mockMarketPrices,
  type BuyerRequest,
  type BuyerRequestStatus,
  type ProductListing,
  type ListingStatus,
} from "@/components/marketplace/marketplace-data";
import type { ListingFormValues } from "@/lib/marketplace-schemas";
import {
  createBuyerRequestOnApi,
  createListingOnApi,
  deleteListingOnApi,
  fetchBrowseListingsFromApi,
  fetchMyBuyerRequestsFromApi,
  fetchMyListingsFromApi,
  updateBuyerRequestStatusOnApi,
  updateListingStatusOnApi,
} from "@/lib/marketplace/client";
import { isSupabaseConfigured } from "@/lib/platform-demo";
import { createClient } from "@/lib/supabase/client";

interface MarketplaceContextValue {
  listings: ProductListing[];
  buyerRequests: BuyerRequest[];
  marketPrices: typeof mockMarketPrices;
  loading: boolean;
  usingApi: boolean;
  currentSellerId: string;
  getListing: (id: string) => ProductListing | undefined;
  refreshMarketplace: () => Promise<void>;
  addListing: (
    data: ListingFormValues,
    images: File[]
  ) => Promise<ProductListing | null>;
  updateListingStatus: (
    id: string,
    status: ListingStatus
  ) => Promise<boolean>;
  deleteListing: (id: string) => Promise<boolean>;
  addBuyerRequest: (
    productId: string,
    data: {
      buyerName: string;
      quantityWanted: number;
      message: string;
      contactPhone: string;
      contactEmail?: string;
    }
  ) => Promise<boolean>;
  updateBuyerRequestStatus: (
    id: string,
    status: BuyerRequestStatus
  ) => Promise<boolean>;
  myListings: ProductListing[];
  myBuyerRequests: BuyerRequest[];
}

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

function mergeUniqueListings(
  mine: ProductListing[],
  browse: ProductListing[]
): ProductListing[] {
  const map = new Map<string, ProductListing>();
  for (const listing of [...mine, ...browse]) {
    map.set(listing.id, listing);
  }
  return Array.from(map.values()).sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const usingApi = isSupabaseConfigured();
  const [listings, setListings] = useState<ProductListing[]>(
    usingApi ? [] : initialListings
  );
  const [buyerRequests, setBuyerRequests] = useState<BuyerRequest[]>(
    usingApi ? [] : initialBuyerRequests
  );
  const [loading, setLoading] = useState(usingApi);
  const [currentSellerId, setCurrentSellerId] = useState(
    usingApi ? "" : CURRENT_SELLER_ID
  );

  const refreshMarketplace = useCallback(async () => {
    if (!usingApi) return;
    setLoading(true);
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const sellerId = user?.id ?? "";
      setCurrentSellerId(sellerId);

      const [browse, mine, requests] = await Promise.all([
        fetchBrowseListingsFromApi(),
        sellerId ? fetchMyListingsFromApi() : Promise.resolve([]),
        sellerId ? fetchMyBuyerRequestsFromApi() : Promise.resolve([]),
      ]);

      setListings(mergeUniqueListings(mine, browse));
      setBuyerRequests(requests);
    } finally {
      setLoading(false);
    }
  }, [usingApi]);

  useEffect(() => {
    void refreshMarketplace();
  }, [refreshMarketplace]);

  const getListing = useCallback(
    (id: string) => listings.find((l) => l.id === id),
    [listings]
  );

  const addListing = useCallback(
    async (data: ListingFormValues, images: File[]) => {
      if (usingApi) {
        const listing = await createListingOnApi(data, images);
        if (!listing) return null;
        setListings((prev) => [listing, ...prev.filter((l) => l.id !== listing.id)]);
        return listing;
      }

      const previewUrls = images.map((file) => URL.createObjectURL(file));
      const listing: ProductListing = {
        id: `prod-${Date.now()}`,
        nameBn: data.nameBn,
        nameEn: data.nameEn,
        category: data.category,
        cropTypeBn: data.nameBn,
        cropTypeEn: data.nameEn,
        quantity: data.quantity,
        unitBn: data.unitBn,
        unitEn: data.unitEn,
        pricePerUnit: data.pricePerUnit,
        descriptionBn: data.descriptionBn,
        descriptionEn: data.descriptionEn,
        images:
          previewUrls.length > 0
            ? previewUrls
            : [
                "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop",
              ],
        sellerId: CURRENT_SELLER_ID,
        seller: currentSeller,
        status: "active",
        locationBn: currentSeller.locationBn,
        locationEn: currentSeller.locationEn,
        createdAt: new Date().toISOString(),
      };
      setListings((prev) => [listing, ...prev]);
      return listing;
    },
    [usingApi]
  );

  const updateListingStatus = useCallback(
    async (id: string, status: ListingStatus) => {
      if (usingApi) {
        const updated = await updateListingStatusOnApi(id, status);
        if (!updated) return false;
        setListings((prev) =>
          prev.map((l) => (l.id === id ? updated : l))
        );
        return true;
      }

      setListings((prev) =>
        prev.map((l) =>
          l.id === id
            ? { ...l, status, quantity: status === "sold" ? 0 : l.quantity }
            : l
        )
      );
      return true;
    },
    [usingApi]
  );

  const deleteListing = useCallback(
    async (id: string) => {
      if (usingApi) {
        const ok = await deleteListingOnApi(id);
        if (!ok) return false;
      }
      setListings((prev) => prev.filter((l) => l.id !== id));
      setBuyerRequests((prev) => prev.filter((r) => r.productId !== id));
      return true;
    },
    [usingApi]
  );

  const addBuyerRequest = useCallback(
    async (
      productId: string,
      data: {
        buyerName: string;
        quantityWanted: number;
        message: string;
        contactPhone: string;
        contactEmail?: string;
      }
    ) => {
      if (usingApi) {
        const request = await createBuyerRequestOnApi(productId, data);
        if (!request) return false;
        setBuyerRequests((prev) => [request, ...prev]);
        return true;
      }

      const product = listings.find((l) => l.id === productId);
      if (!product) return false;

      const request: BuyerRequest = {
        id: `br-${Date.now()}`,
        productId,
        productNameBn: product.nameBn,
        productNameEn: product.nameEn,
        buyerName: data.buyerName,
        quantityWanted: data.quantityWanted,
        unitBn: product.unitBn,
        unitEn: product.unitEn,
        message: data.message,
        contactPhone: data.contactPhone,
        contactEmail: data.contactEmail || undefined,
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      setBuyerRequests((prev) => [request, ...prev]);
      return true;
    },
    [listings, usingApi]
  );

  const updateBuyerRequestStatus = useCallback(
    async (id: string, status: BuyerRequestStatus) => {
      if (usingApi) {
        const updated = await updateBuyerRequestStatusOnApi(id, status);
        if (!updated) return false;
        setBuyerRequests((prev) =>
          prev.map((r) => (r.id === id ? updated : r))
        );
        return true;
      }

      setBuyerRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r))
      );
      return true;
    },
    [usingApi]
  );

  const sellerKey = usingApi ? currentSellerId : CURRENT_SELLER_ID;

  const myListings = useMemo(
    () =>
      sellerKey
        ? listings.filter((l) => l.sellerId === sellerKey)
        : [],
    [listings, sellerKey]
  );

  const myBuyerRequests = useMemo(() => {
    if (usingApi) return buyerRequests;
    const myProductIds = new Set(myListings.map((l) => l.id));
    return buyerRequests.filter((r) => myProductIds.has(r.productId));
  }, [buyerRequests, myListings, usingApi]);

  const value = useMemo(
    () => ({
      listings,
      buyerRequests,
      marketPrices: mockMarketPrices,
      loading,
      usingApi,
      currentSellerId: sellerKey,
      getListing,
      refreshMarketplace,
      addListing,
      updateListingStatus,
      deleteListing,
      addBuyerRequest,
      updateBuyerRequestStatus,
      myListings,
      myBuyerRequests,
    }),
    [
      listings,
      buyerRequests,
      loading,
      usingApi,
      sellerKey,
      getListing,
      refreshMarketplace,
      addListing,
      updateListingStatus,
      deleteListing,
      addBuyerRequest,
      updateBuyerRequestStatus,
      myListings,
      myBuyerRequests,
    ]
  );

  return (
    <MarketplaceContext.Provider value={value}>
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) {
    throw new Error("useMarketplace must be used within MarketplaceProvider");
  }
  return ctx;
}
