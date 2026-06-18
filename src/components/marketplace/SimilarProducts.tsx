"use client";

import { ProductCard } from "@/components/marketplace/ProductCard";
import { useLanguage } from "@/hooks/useLanguage";
import { useMarketplace } from "@/context/MarketplaceContext";
import type { ProductListing } from "@/components/marketplace/marketplace-data";

interface SimilarProductsProps {
  product: ProductListing;
  limit?: number;
}

export function SimilarProducts({ product, limit = 4 }: SimilarProductsProps) {
  const { t } = useLanguage();
  const { listings } = useMarketplace();

  const similar = listings
    .filter(
      (l) =>
        l.id !== product.id &&
        l.category === product.category &&
        l.status === "active"
    )
    .slice(0, limit);

  if (similar.length === 0) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
        {t("marketplace.similarProducts")}
      </h2>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {similar.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}
