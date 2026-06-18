"use client";

import { ProductCard } from "@/components/marketplace/ProductCard";
import type { ProductListing } from "@/components/marketplace/marketplace-data";
import { useLanguage } from "@/hooks/useLanguage";

interface ProfileListingsTabProps {
  listings: ProductListing[];
}

export function ProfileListingsTab({ listings }: ProfileListingsTabProps) {
  const { t } = useLanguage();

  if (listings.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
        {t("profile.noListings")}
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {listings.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
