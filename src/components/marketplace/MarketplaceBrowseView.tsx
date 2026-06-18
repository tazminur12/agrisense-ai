"use client";

import { useMemo, useState } from "react";
import { Store } from "lucide-react";
import { ProductCard } from "@/components/marketplace/ProductCard";
import {
  MarketplaceFilters,
  type MarketplaceFiltersState,
} from "@/components/marketplace/MarketplaceFilters";
import { LiveMarketPriceWidget } from "@/components/marketplace/LiveMarketPriceWidget";
import { EmptyTabState } from "@/components/farms/EmptyTabState";
import { useLanguage } from "@/hooks/useLanguage";
import { useMarketplace } from "@/context/MarketplaceContext";
import { locationMatches } from "@/components/marketplace/marketplace-data";

const DEFAULT_FILTERS: MarketplaceFiltersState = {
  search: "",
  cropType: "all",
  location: "all",
  priceMin: 0,
  priceMax: 200,
};

export function MarketplaceBrowseView() {
  const { t } = useLanguage();
  const { listings } = useMarketplace();
  const [filters, setFilters] = useState<MarketplaceFiltersState>(DEFAULT_FILTERS);

  const activeListings = useMemo(() => {
    return listings.filter((product) => {
      if (product.status !== "active") return false;

      const name = `${product.nameBn} ${product.nameEn}`.toLowerCase();
      if (filters.search && !name.includes(filters.search.toLowerCase())) {
        return false;
      }

      if (filters.cropType !== "all" && product.category !== filters.cropType) {
        return false;
      }

      if (!locationMatches(product, filters.location)) return false;

      if (
        product.pricePerUnit < filters.priceMin ||
        product.pricePerUnit > filters.priceMax
      ) {
        return false;
      }

      return true;
    });
  }, [listings, filters]);

  return (
    <div className="space-y-8">
      <header className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
          <Store className="h-5 w-5 text-krishi-canopy dark:text-krishi-sprout" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
            {t("publicNav.marketplace")}
          </h1>
          <p className="mt-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70 md:text-base">
            {t("marketplace.pageDesc")}
          </p>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="space-y-6 lg:col-span-3">
          <MarketplaceFilters filters={filters} onChange={setFilters} />
          {activeListings.length === 0 ? (
            <EmptyTabState title={t("marketplace.noProducts")} />
          ) : (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
              {activeListings.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
        <div className="lg:col-span-1">
          <LiveMarketPriceWidget />
        </div>
      </div>
    </div>
  );
}
