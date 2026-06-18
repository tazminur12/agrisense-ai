"use client";

import {
  createContext,
  useCallback,
  useContext,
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

interface MarketplaceContextValue {
  listings: ProductListing[];
  buyerRequests: BuyerRequest[];
  marketPrices: typeof mockMarketPrices;
  getListing: (id: string) => ProductListing | undefined;
  addListing: (
    data: ListingFormValues,
    images: string[]
  ) => ProductListing;
  updateListingStatus: (id: string, status: ListingStatus) => void;
  deleteListing: (id: string) => void;
  addBuyerRequest: (
    productId: string,
    data: {
      buyerName: string;
      quantityWanted: number;
      message: string;
      contactPhone: string;
      contactEmail?: string;
    }
  ) => void;
  updateBuyerRequestStatus: (
    id: string,
    status: BuyerRequestStatus
  ) => void;
  myListings: ProductListing[];
  myBuyerRequests: BuyerRequest[];
}

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [listings, setListings] = useState<ProductListing[]>(initialListings);
  const [buyerRequests, setBuyerRequests] =
    useState<BuyerRequest[]>(initialBuyerRequests);

  const getListing = useCallback(
    (id: string) => listings.find((l) => l.id === id),
    [listings]
  );

  const addListing = useCallback(
    (data: ListingFormValues, images: string[]) => {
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
        images: images.length > 0 ? images : [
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
    []
  );

  const updateListingStatus = useCallback(
    (id: string, status: ListingStatus) => {
      setListings((prev) =>
        prev.map((l) =>
          l.id === id
            ? { ...l, status, quantity: status === "sold" ? 0 : l.quantity }
            : l
        )
      );
    },
    []
  );

  const deleteListing = useCallback((id: string) => {
    setListings((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const addBuyerRequest = useCallback(
    (
      productId: string,
      data: {
        buyerName: string;
        quantityWanted: number;
        message: string;
        contactPhone: string;
        contactEmail?: string;
      }
    ) => {
      const product = listings.find((l) => l.id === productId);
      if (!product) return;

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
    },
    [listings]
  );

  const updateBuyerRequestStatus = useCallback(
    (id: string, status: BuyerRequestStatus) => {
      setBuyerRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r))
      );
    },
    []
  );

  const myListings = useMemo(
    () => listings.filter((l) => l.sellerId === CURRENT_SELLER_ID),
    [listings]
  );

  const myBuyerRequests = useMemo(() => {
    const myProductIds = new Set(myListings.map((l) => l.id));
    return buyerRequests.filter((r) => myProductIds.has(r.productId));
  }, [buyerRequests, myListings]);

  const value = useMemo(
    () => ({
      listings,
      buyerRequests,
      marketPrices: mockMarketPrices,
      getListing,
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
      getListing,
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
