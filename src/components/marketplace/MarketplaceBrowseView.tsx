"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Store,
  ShieldCheck,
  Truck,
  BadgePercent,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { ProductCard } from "@/components/marketplace/ProductCard";
import {
  MarketplaceFilters,
  type MarketplaceFiltersState,
} from "@/components/marketplace/MarketplaceFilters";
import { LiveMarketPriceWidget } from "@/components/marketplace/LiveMarketPriceWidget";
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
import { CATEGORY_KEYS } from "@/components/marketplace/marketplace-utils";
import type { ProductCategory } from "@/components/marketplace/marketplace-data";
import { formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";

const DEFAULT_FILTERS: MarketplaceFiltersState = {
  search: "",
  cropType: "all",
  location: "all",
  priceMin: 0,
  priceMax: 200,
};

const CATEGORIES: { value: string; category?: ProductCategory }[] = [
  { value: "all" },
  { value: "vegetables", category: "vegetables" },
  { value: "fruits", category: "fruits" },
  { value: "grains", category: "grains" },
  { value: "dairy", category: "dairy" },
];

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
    <div className="pb-16 sm:pb-12">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-krishi-mist bg-krishi-rice dark:border-krishi-dark-border dark:bg-krishi-dark-bg">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-krishi-sun/20 via-transparent to-transparent"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 md:py-14">
          <div className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/30 bg-krishi-leaf/10 px-3 py-1.5 text-xs font-medium text-krishi-canopy dark:text-krishi-sprout">
                <Store className="h-3.5 w-3.5 shrink-0" aria-hidden />
                {t("marketplace.freshFromFarm")}
              </div>
              <h1
                className={cn(
                  "text-2xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-3xl md:text-4xl",
                  lang === "bn" ? "font-display-bn" : "font-display-en"
                )}
              >
                {t("publicNav.marketplace")}
              </h1>
              <p className="mt-2 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70 sm:mt-3 sm:text-base md:text-lg">
                {t("marketplace.heroSubtitle")}
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="h-11 w-full shrink-0 gap-2 sm:w-auto md:self-auto"
            >
              <Link href="/register">{t("marketplace.sellCta")}</Link>
            </Button>
          </div>

          <div className="mt-6 grid gap-2 sm:mt-8 sm:grid-cols-3 sm:gap-3">
            <TrustPill icon={ShieldCheck} label={t("marketplace.verifiedSellers")} />
            <TrustPill icon={Truck} label={t("marketplace.directFromFarm")} />
            <TrustPill icon={BadgePercent} label={t("marketplace.fairPrices")} />
          </div>
        </div>
      </section>

      {/* Category chips — horizontal scroll */}
      <section className="border-b border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center gap-2 overflow-x-auto py-3 scrollbar-none sm:py-4">
            <span className="mr-1 hidden shrink-0 text-xs font-medium uppercase tracking-wide text-krishi-ink/50 sm:inline dark:text-krishi-dark-text/50">
              {t("marketplace.browseCategories")}
            </span>
            {CATEGORIES.map((cat) => {
              const isActive = filters.cropType === cat.value;
              const label =
                cat.value === "all"
                  ? t("marketplace.allCrops")
                  : t(CATEGORY_KEYS[cat.category!]);
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setCategory(cat.value)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors",
                    "min-h-11 touch-manipulation",
                    isActive
                      ? "border-krishi-canopy bg-krishi-canopy text-white dark:border-krishi-leaf dark:bg-krishi-leaf"
                      : "border-krishi-mist bg-krishi-rice text-krishi-ink active:bg-krishi-mist/50 dark:border-krishi-dark-border dark:bg-krishi-dark-bg dark:text-krishi-dark-text"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main content */}
      <div className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 sm:pt-8">
        <div className="grid gap-6 lg:grid-cols-4 lg:gap-8">
          {/* Sidebar — desktop */}
          <aside className="hidden lg:col-span-1 lg:block">
            <div className="sticky top-20 space-y-6">
              <MarketplaceFilters
                filters={filters}
                onChange={setFilters}
                onClear={hasActiveFilters ? clearFilters : undefined}
                variant="sidebar"
              />
              <LiveMarketPriceWidget />
            </div>
          </aside>

          {/* Products */}
          <div className="min-w-0 lg:col-span-3">
            {/* Sticky toolbar on mobile */}
            <div
              className={cn(
                "mb-4 space-y-3 sm:mb-6 sm:space-y-0",
                "sticky top-16 z-20 -mx-4 border-b border-krishi-mist/80 bg-krishi-rice/95 px-4 py-3 backdrop-blur-md",
                "sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none",
                "dark:border-krishi-dark-border/80 dark:bg-krishi-dark-bg/95 sm:dark:bg-transparent"
              )}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                    {formatNumber(activeListings.length, lang)}{" "}
                    {t("marketplace.productsFound")}
                  </p>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-0.5 flex min-h-8 items-center gap-1 text-xs text-krishi-leaf hover:underline"
                    >
                      <X className="h-3 w-3 shrink-0" />
                      {t("marketplace.clearFilters")}
                    </button>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="relative h-10 min-h-10 flex-1 gap-2 lg:hidden"
                    onClick={() => setMobileFiltersOpen(true)}
                  >
                    <SlidersHorizontal className="h-4 w-4 shrink-0" />
                    {t("marketplace.filters")}
                    {activeFilterCount > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-krishi-canopy text-[10px] font-bold text-white dark:bg-krishi-leaf">
                        {formatNumber(activeFilterCount, lang)}
                      </span>
                    )}
                  </Button>
                  <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
                    <SelectTrigger className="h-10 min-h-10 flex-1 bg-white sm:min-w-[11rem] sm:flex-none dark:bg-krishi-dark-surface">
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

            {/* Mobile filter sheet */}
            <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
              <SheetContent
                side="right"
                closeLabel={t("common.closeMenu")}
                className="w-full max-w-sm overflow-y-auto p-0 sm:max-w-md"
              >
                <SheetHeader className="border-b border-krishi-mist px-6 py-4 pr-14 dark:border-krishi-dark-border">
                  <SheetTitle>{t("marketplace.filters")}</SheetTitle>
                </SheetHeader>
                <div className="space-y-4 px-4 py-4">
                  <MarketplaceFilters
                    filters={filters}
                    onChange={setFilters}
                    onClear={hasActiveFilters ? clearFilters : undefined}
                    variant="sheet"
                  />
                  <LiveMarketPriceWidget />
                </div>
                <div className="sticky bottom-0 border-t border-krishi-mist bg-krishi-rice p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg">
                  <Button
                    className="h-11 w-full"
                    onClick={() => setMobileFiltersOpen(false)}
                  >
                    {t("marketplace.applyFilters")} ({formatNumber(activeListings.length, lang)})
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            {activeListings.length === 0 ? (
              <div className="rounded-xl border border-krishi-mist bg-white p-6 sm:p-8 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                <EmptyTabState
                  title={t("marketplace.noProducts")}
                  description={t("marketplace.noProductsDesc")}
                />
                {hasActiveFilters && (
                  <div className="mt-4 text-center">
                    <Button variant="outline" className="h-11" onClick={clearFilters}>
                      {t("marketplace.clearFilters")}
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-3">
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
  );
}

function TrustPill({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-krishi-mist/80 bg-white/80 px-3 py-2.5 backdrop-blur-sm sm:px-4 sm:py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-krishi-canopy/10 text-krishi-canopy sm:h-9 sm:w-9 dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
        <Icon className="h-4 w-4" aria-hidden />
      </div>
      <p className="text-xs font-medium leading-snug text-krishi-ink sm:text-sm dark:text-krishi-dark-text">
        {label}
      </p>
    </div>
  );
}
