"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Package, Phone, Sprout, User } from "lucide-react";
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
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-linear-to-br from-krishi-mist/50 to-krishi-leaf/10 p-4 text-center dark:from-krishi-dark-border/30 dark:to-krishi-leaf/5">
        <Sprout className="h-10 w-10 text-krishi-leaf/60" aria-hidden />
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
        "object-cover transition-transform duration-500 group-hover:scale-[1.04]",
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
  const sellerName = product.seller.name;
  const isSold = product.status === "sold";
  const isLowStock =
    product.status === "active" && product.quantity < LOW_STOCK_THRESHOLD;

  return (
    <Card
      className={cn(
        "group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border-krishi-mist/80 bg-white shadow-sm",
        "transition-all duration-300 hover:-translate-y-1 hover:border-krishi-leaf/35 hover:shadow-xl hover:shadow-krishi-canopy/10",
        "dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:hover:shadow-krishi-leaf/5",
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
          className="absolute inset-0 bg-linear-to-t from-krishi-canopy/40 via-krishi-canopy/5 to-transparent opacity-60 transition-opacity group-hover:opacity-80"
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

        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
          <span className="rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-krishi-canopy shadow-sm backdrop-blur-sm dark:bg-krishi-dark-surface/95 dark:text-krishi-sprout">
            {t("marketplace.viewDetails")}
          </span>
        </div>
      </Link>

      <CardContent className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <div className="mb-3 flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
            <User className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-krishi-ink/55 dark:text-krishi-dark-text/55">
              {sellerName}
            </p>
            <div className="flex items-center gap-1">
              <StarRating rating={product.seller.rating} className="scale-75 origin-left" />
              <span className="font-data text-[11px] font-semibold text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {formatNumber(product.seller.rating, lang)}
              </span>
            </div>
          </div>
        </div>

        <Link href={`/marketplace/${product.id}`} className="min-w-0">
          <h3 className="line-clamp-2 min-h-[2.75rem] text-[15px] font-semibold leading-snug text-krishi-ink transition-colors hover:text-krishi-leaf dark:text-krishi-dark-text sm:text-base">
            {name}
          </h3>
        </Link>

        <div className="mt-3 flex items-end justify-between gap-2 border-b border-krishi-mist/80 pb-3 dark:border-krishi-dark-border">
          <p className="font-data text-2xl font-bold leading-none text-krishi-canopy dark:text-krishi-sprout">
            {formatPrice(product.pricePerUnit, product.unitBn, product.unitEn, lang)}
          </p>
          <p className="flex items-center gap-1 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            <Package className="h-3.5 w-3.5 shrink-0" />
            {formatNumber(product.quantity, lang)} {unit}
          </p>
        </div>

        <p className="mt-3 flex items-center gap-1.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-krishi-leaf dark:text-krishi-sprout" />
          <span className="truncate">{location}</span>
        </p>

        <div className="mt-4 grid w-full grid-cols-2 gap-2">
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
      </CardContent>
    </Card>
  );
}
