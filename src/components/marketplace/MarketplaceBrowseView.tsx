"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpDown,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { ProductCard } from "@/components/marketplace/ProductCard";
import {
  MarketplaceFilters,
  type MarketplaceFiltersState,
} from "@/components/marketplace/MarketplaceFilters";
import { LiveMarketPriceWidget } from "@/components/marketplace/LiveMarketPriceWidget";
import { MarketplaceCategoryBar } from "@/components/marketplace/MarketplaceCategoryBar";
import { MarketplaceHero } from "@/components/marketplace/MarketplaceHero";
import { MarketplaceMobilePriceStrip } from "@/components/marketplace/MarketplaceMobilePriceStrip";
import { MarketplaceSellBanner } from "@/components/marketplace/MarketplaceSellBanner";
import { EmptyTabState } from "@/components/farms/EmptyTabState";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useLanguage } from "@/hooks/useLanguage";
import { useMarketplace } from "@/context/MarketplaceContext";
import { locationMatches } from "@/components/marketplace/marketplace-data";
import { formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";

const DEFAULT_FILTERS: MarketplaceFiltersState = {
  search: "",
  cropType: "all",
  location: "all",
  priceMin: 0,
  priceMax: 200,
};

type SortKey = "newest" | "price_asc" | "price_desc" | "name";

export function MarketplaceBrowseView() {
  const { lang, t } = useLanguage();
  const { listings } = useMarketplace();
  const [filters, setFilters] = useState<MarketplaceFiltersState>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortKey>("newest");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeListings = useMemo(() => {
    let result = listings.filter((product) => {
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

    result = [...result].sort((a, b) => {
      if (sort === "price_asc") return a.pricePerUnit - b.pricePerUnit;
      if (sort === "price_desc") return b.pricePerUnit - a.pricePerUnit;
      if (sort === "name") {
        const nameA = lang === "bn" ? a.nameBn : a.nameEn;
        const nameB = lang === "bn" ? b.nameBn : b.nameEn;
        return nameA.localeCompare(nameB);
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return result;
  }, [listings, filters, sort, lang]);

  const sellerCount = useMemo(() => {
    const ids = new Set(
      listings.filter((p) => p.status === "active").map((p) => p.sellerId)
    );
    return ids.size;
  }, [listings]);

  const hasActiveFilters =
    filters.search !== "" ||
    filters.cropType !== "all" ||
    filters.location !== "all" ||
    filters.priceMin > 0 ||
    filters.priceMax < 200;

  const activeFilterCount = [
    filters.search !== "",
    filters.cropType !== "all",
    filters.location !== "all",
    filters.priceMin > 0 || filters.priceMax < 200,
  ].filter(Boolean).length;

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  const setCategory = (value: string) => {
    setFilters((prev) => ({ ...prev, cropType: value }));
  };

  return (
    <div>
      <MarketplaceHero
        productCount={activeListings.length}
        sellerCount={sellerCount}
        search={filters.search}
        onSearchChange={(search) =>
          setFilters((prev) => ({ ...prev, search }))
        }
      />

      <MarketplaceCategoryBar
        activeCategory={filters.cropType}
        onCategoryChange={setCategory}
      />

      <MarketplaceMobilePriceStrip />

      <div className="relative bg-krishi-rice dark:bg-krishi-dark-bg">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(ellipse_at_50%_0%,rgba(63,140,95,0.06)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_50%_0%,rgba(63,140,95,0.1)_0%,transparent_70%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
          <div className="grid gap-6 lg:grid-cols-4 lg:gap-8">
            <aside className="hidden lg:col-span-1 lg:block">
              <div className="sticky top-28 space-y-6">
                <MarketplaceFilters
                  filters={filters}
                  onChange={setFilters}
                  onClear={hasActiveFilters ? clearFilters : undefined}
                  variant="sidebar"
                />
                <LiveMarketPriceWidget />
              </div>
            </aside>

            <div className="min-w-0 lg:col-span-3">
              <div
                className={cn(
                  "z-20 mb-5 rounded-2xl border border-krishi-mist/80 bg-white/90 p-3 shadow-sm backdrop-blur-sm",
                  "sticky top-[7.25rem] -mx-1 sm:static sm:mx-0 sm:mb-6 sm:p-4",
                  "lg:top-28 lg:static",
                  "dark:border-krishi-dark-border dark:bg-krishi-dark-surface/90"
                )}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                      <span className="font-data text-lg text-krishi-canopy dark:text-krishi-sprout">
                        {formatNumber(activeListings.length, lang)}
                      </span>{" "}
                      {t("marketplace.productsFound")}
                    </p>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={clearFilters}
                        className="mt-1 flex min-h-9 items-center gap-1 text-xs font-medium text-krishi-leaf hover:underline dark:text-krishi-sprout"
                      >
                        <X className="h-3 w-3 shrink-0" />
                        {t("marketplace.clearFilters")}
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:flex sm:gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="relative h-11 min-h-11 gap-2 border-krishi-mist lg:hidden dark:border-krishi-dark-border"
                      onClick={() => setMobileFiltersOpen(true)}
                    >
                      <SlidersHorizontal className="h-4 w-4 shrink-0" />
                      <span className="truncate">{t("marketplace.filters")}</span>
                      {activeFilterCount > 0 && (
                        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-krishi-canopy text-[10px] font-bold text-white dark:bg-krishi-leaf">
                          {formatNumber(activeFilterCount, lang)}
                        </span>
                      )}
                    </Button>

                    <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
                      <SelectTrigger className="h-11 min-h-11 border-krishi-mist bg-white sm:min-w-[12rem] dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                        <ArrowUpDown className="mr-1 h-4 w-4 shrink-0 text-krishi-ink/40" />
                        <SelectValue placeholder={t("marketplace.sortBy")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="newest">{t("marketplace.sortNewest")}</SelectItem>
                        <SelectItem value="price_asc">{t("marketplace.sortPriceLow")}</SelectItem>
                        <SelectItem value="price_desc">{t("marketplace.sortPriceHigh")}</SelectItem>
                        <SelectItem value="name">{t("marketplace.sortName")}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                <SheetContent
                  side="bottom"
                  closeLabel={t("common.closeMenu")}
                  className="max-h-[88vh] overflow-hidden rounded-t-2xl p-0 pb-[env(safe-area-inset-bottom)]"
                >
                  <SheetHeader className="border-b border-krishi-mist px-5 py-4 pr-14 dark:border-krishi-dark-border">
                    <SheetTitle>{t("marketplace.filters")}</SheetTitle>
                  </SheetHeader>
                  <div className="max-h-[calc(88vh-8rem)] space-y-4 overflow-y-auto px-4 py-4">
                    <MarketplaceFilters
                      filters={filters}
                      onChange={setFilters}
                      onClear={hasActiveFilters ? clearFilters : undefined}
                      variant="sheet"
                    />
                    <div className="lg:hidden">
                      <LiveMarketPriceWidget compact />
                    </div>
                  </div>
                  <div className="sticky bottom-0 border-t border-krishi-mist bg-krishi-rice p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg">
                    <Button
                      className="h-12 w-full text-base"
                      onClick={() => setMobileFiltersOpen(false)}
                    >
                      {t("marketplace.applyFilters")} ({formatNumber(activeListings.length, lang)})
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>

              {activeListings.length === 0 ? (
                <div className="rounded-2xl border border-krishi-mist bg-white p-6 shadow-sm sm:p-10 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                  <EmptyTabState
                    title={t("marketplace.noProducts")}
                    description={t("marketplace.noProductsDesc")}
                  />
                  {hasActiveFilters && (
                    <div className="mt-5 text-center">
                      <Button variant="outline" className="h-11 min-w-[10rem]" onClick={clearFilters}>
                        {t("marketplace.clearFilters")}
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 xl:grid-cols-3">
                  {activeListings.map((product) => (
                    <div key={product.id} className="min-w-0">
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <MarketplaceSellBanner />
    </div>
  );
}
