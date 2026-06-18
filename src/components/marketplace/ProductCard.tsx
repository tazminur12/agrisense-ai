"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, ArrowRight, Package, Sprout } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/marketplace/StarRating";
import { useLanguage } from "@/hooks/useLanguage";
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
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-krishi-mist/50 p-4 text-center dark:bg-krishi-dark-border/30">
        <Sprout className="h-8 w-8 text-krishi-leaf/60" aria-hidden />
        <span className="line-clamp-2 text-xs font-medium text-krishi-ink/50 dark:text-krishi-dark-text/50">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
      className={cn(
        "object-cover transition-transform duration-500 group-hover:scale-105",
        isSold && "grayscale"
      )}
      onError={() => setFailed(true)}
    />
  );
}

export function ProductCard({ product }: ProductCardProps) {
  const { lang, t } = useLanguage();
  const name = lang === "bn" ? product.nameBn : product.nameEn;
  const location = lang === "bn" ? product.locationBn : product.locationEn;
  const unit = lang === "bn" ? product.unitBn : product.unitEn;
  const isSold = product.status === "sold";
  const isLowStock =
    product.status === "active" && product.quantity < LOW_STOCK_THRESHOLD;

  return (
    <Card
      className={cn(
        "group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border-krishi-mist/80 shadow-sm",
        "transition-all hover:-translate-y-0.5 hover:border-krishi-leaf/35 hover:shadow-lg",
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
          className="absolute inset-0 bg-linear-to-t from-krishi-canopy/25 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100"
        />

        {isSold && (
          <div className="absolute inset-0 flex items-center justify-center bg-krishi-ink/50">
            <Badge className="bg-white/95 text-xs text-krishi-ink">
              {t("marketplace.statusSold")}
            </Badge>
          </div>
        )}

        <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1.5 sm:left-3 sm:top-3">
          <Badge
            variant="secondary"
            className="border-0 bg-white/95 text-[11px] font-semibold text-krishi-canopy backdrop-blur-sm dark:bg-krishi-dark-surface/95"
          >
            {t(CATEGORY_KEYS[product.category])}
          </Badge>
          {isLowStock && !isSold && (
            <Badge variant="warning" className="text-[11px]">
              {t("marketplace.lowStock")}
            </Badge>
          )}
        </div>
      </Link>

      <CardContent className="flex min-w-0 flex-1 flex-col p-4 sm:p-4">
        <Link href={`/marketplace/${product.id}`} className="min-w-0">
          <h3 className="line-clamp-2 min-h-[2.75rem] text-[15px] font-semibold leading-snug text-krishi-ink transition-colors hover:text-krishi-leaf dark:text-krishi-dark-text sm:min-h-[2.5rem] sm:text-base">
            {name}
          </h3>
        </Link>

        <p className="mt-2 font-data text-xl font-bold leading-none text-krishi-canopy dark:text-krishi-sprout">
          {formatPrice(product.pricePerUnit, product.unitBn, product.unitEn, lang)}
        </p>

        <p className="mt-2 flex items-center gap-1.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
          <Package className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span>
            {formatNumber(product.quantity, lang)} {unit}{" "}
            {t("marketplace.inStock")}
          </span>
        </p>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-krishi-mist pt-3 dark:border-krishi-dark-border">
          <div className="flex min-w-0 items-center gap-1.5">
            <StarRating rating={product.seller.rating} className="scale-90" />
            <span className="shrink-0 font-data text-xs font-semibold text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {formatNumber(product.seller.rating, lang)}
            </span>
          </div>
          <p className="flex min-w-0 max-w-[55%] items-center gap-1 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span className="truncate">{location}</span>
          </p>
        </div>

        <div className="mt-3 grid w-full grid-cols-2 gap-2">
          <Button
            asChild
            size="sm"
            className="h-11 min-h-11 w-full min-w-0 text-sm"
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
            className="h-11 min-h-11 w-full min-w-0 text-sm"
          >
            <Link href={`/marketplace/${product.id}`} className="inline-flex w-full items-center justify-center gap-1.5">
              <span className="truncate">{t("marketplace.detailsShort")}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
