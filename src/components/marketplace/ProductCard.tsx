"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin, Package, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/marketplace/StarRating";
import { SmartImage } from "@/components/shared/SmartImage";
import { useLanguage } from "@/hooks/useLanguage";
import { useReviews } from "@/context/ReviewsContext";
import type { ProductListing } from "@/components/marketplace/marketplace-data";
import { formatNumber } from "@/lib/format-date";
import {
  CATEGORY_KEYS,
  formatPrice,
} from "@/components/marketplace/marketplace-utils";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: ProductListing;
}

const LOW_STOCK_THRESHOLD = 100;

function ProductImage({
  src,
  alt,
  isSold,
}: {
  src: string;
  alt: string;
  isSold: boolean;
}) {
  return (
    <SmartImage
      src={src}
      kind="product"
      widthHint={800}
      alt={alt}
      fill
      sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
      className={cn(
        "object-cover transition-transform duration-700 group-hover:scale-[1.04]",
        isSold && "grayscale"
      )}
    />
  );
}

export function ProductCard({ product }: ProductCardProps) {
  const { lang, t } = useLanguage();
  const { getTrustSummary } = useReviews();
  const trust = getTrustSummary(product.seller.id);
  const name = lang === "bn" ? product.nameBn : product.nameEn;
  const location = lang === "bn" ? product.locationBn : product.locationEn;
  const unit = lang === "bn" ? product.unitBn : product.unitEn;
  const sellerName = product.seller.name;
  const isSold = product.status === "sold";
  const isLowStock =
    product.status === "active" && product.quantity < LOW_STOCK_THRESHOLD;
  const displayRating =
    trust.reviewCount > 0 ? trust.rating : product.seller.rating;
  const displayCount =
    trust.reviewCount > 0 ? trust.reviewCount : product.seller.reviewCount;

  return (
    <article
      className={cn(
        "group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-krishi-mist/70 bg-white",
        "transition-all duration-300 hover:-translate-y-1 hover:border-krishi-leaf/30 hover:shadow-[0_24px_48px_-28px_rgba(27,77,62,0.35)]",
        "dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        isSold && "opacity-90"
      )}
    >
      <Link
        href={`/marketplace/${product.id}`}
        className="relative block aspect-[5/4] w-full shrink-0 overflow-hidden bg-krishi-mist/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-inset sm:aspect-[4/3]"
      >
        <ProductImage src={product.images[0]} alt={name} isSold={isSold} />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(14,26,20,0.55)_100%)]"
        />

        {isSold && (
          <div className="absolute inset-0 flex items-center justify-center bg-krishi-ink/55 backdrop-blur-[1px]">
            <Badge className="border-0 bg-white/95 px-3 py-1 text-xs font-semibold text-krishi-ink">
              {t("marketplace.statusSold")}
            </Badge>
          </div>
        )}

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <Badge className="border-0 bg-white/95 text-[11px] font-semibold text-krishi-canopy shadow-sm backdrop-blur-sm dark:bg-krishi-dark-surface/95">
            {t(CATEGORY_KEYS[product.category])}
          </Badge>
          {isLowStock && !isSold && (
            <Badge variant="warning" className="text-[11px] shadow-sm">
              {t("marketplace.lowStock")}
            </Badge>
          )}
        </div>

        <div className="absolute bottom-3 left-3 right-3">
          <p className="font-data text-xl font-bold text-white drop-shadow-sm sm:text-2xl">
            {formatPrice(product.pricePerUnit, product.unitBn, product.unitEn, lang)}
          </p>
        </div>
      </Link>

      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <p className="flex min-w-0 items-center gap-1 truncate text-xs font-medium text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {product.seller.verified ? (
              <BadgeCheck
                className="h-3.5 w-3.5 shrink-0 text-krishi-leaf"
                aria-label={t("marketplace.verifiedSeller")}
              />
            ) : null}
            <span className="truncate">{sellerName}</span>
          </p>
          <div className="flex shrink-0 items-center gap-1">
            <StarRating
              rating={displayRating}
              className="scale-75 origin-right"
            />
            <span className="font-data text-[11px] font-semibold text-krishi-ink/40 dark:text-krishi-dark-text/40">
              {formatNumber(displayRating, lang)}
            </span>
            {displayCount > 0 ? (
              <span className="font-data text-[10px] text-krishi-ink/35 dark:text-krishi-dark-text/35">
                ({formatNumber(displayCount, lang)})
              </span>
            ) : null}
          </div>
        </div>

        <Link href={`/marketplace/${product.id}`} className="min-w-0">
          <h3
            className={cn(
              "line-clamp-2 min-h-[2.75rem] text-[15px] font-semibold leading-snug text-krishi-ink transition-colors hover:text-krishi-leaf dark:text-krishi-dark-text sm:text-base",
              lang === "bn" ? "font-display-bn" : undefined
            )}
          >
            {name}
          </h3>
        </Link>

        <div className="mt-3 flex items-center justify-between gap-2 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
          <p className="flex min-w-0 items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-krishi-leaf dark:text-krishi-sprout" />
            <span className="truncate">{location}</span>
          </p>
          <p className="flex shrink-0 items-center gap-1">
            <Package className="h-3.5 w-3.5" />
            {formatNumber(product.quantity, lang)} {unit}
          </p>
        </div>

        <div className="mt-4 grid w-full grid-cols-2 gap-2">
          <Button
            asChild
            size="sm"
            className="h-11 min-h-11 w-full min-w-0 bg-krishi-canopy text-sm hover:bg-krishi-leaf"
            variant={isSold ? "secondary" : "default"}
            disabled={isSold}
          >
            <a href={`tel:${product.seller.phone}`}>
              <Phone className="h-4 w-4 shrink-0" aria-hidden />
              <span className="truncate">{t("marketplace.callShort")}</span>
            </a>
          </Button>
          <Button
            asChild
            size="sm"
            variant="outline"
            className="h-11 min-h-11 w-full min-w-0 border-krishi-mist text-sm dark:border-krishi-dark-border"
          >
            <Link
              href={`/marketplace/${product.id}`}
              className="inline-flex w-full items-center justify-center gap-1.5"
            >
              <span className="truncate">{t("marketplace.detailsShort")}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
