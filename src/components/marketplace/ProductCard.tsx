"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/hooks/useLanguage";
import type { ProductListing } from "@/components/marketplace/marketplace-data";
import { formatNumber } from "@/lib/format-date";
import { formatPrice } from "@/components/marketplace/marketplace-utils";

interface ProductCardProps {
  product: ProductListing;
}

export function ProductCard({ product }: ProductCardProps) {
  const { lang, t } = useLanguage();
  const name = lang === "bn" ? product.nameBn : product.nameEn;
  const location = lang === "bn" ? product.locationBn : product.locationEn;
  const isSold = product.status === "sold";

  return (
    <Card className="group h-full overflow-hidden transition-transform hover:-translate-y-0.5 hover:shadow-md">
      <Link
        href={`/marketplace/${product.id}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-t-xl dark:focus-visible:ring-offset-krishi-dark-bg"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-krishi-mist/30">
          <Image
            src={product.images[0]}
            alt=""
            fill
            sizes="(max-width: 640px) 50vw, 25vw"
            className="object-cover transition-transform group-hover:scale-105"
          />
          {isSold && (
            <Badge variant="secondary" className="absolute left-3 top-3">
              {t("marketplace.statusSold")}
            </Badge>
          )}
        </div>
      </Link>
      <CardContent className="p-4">
        <Link href={`/marketplace/${product.id}`}>
          <h3 className="line-clamp-2 font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {name}
          </h3>
        </Link>
        <p className="mt-1 font-mono text-lg font-bold text-krishi-canopy dark:text-krishi-sprout">
          {formatPrice(product.pricePerUnit, product.unitBn, product.unitEn, lang)}
        </p>
        <p className="mt-2 flex items-center gap-1 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
          <MapPin className="h-3 w-3 shrink-0" aria-hidden />
          <span className="truncate">{product.seller.name} · {location}</span>
        </p>
        <p className="mt-1 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
          {t("marketplace.quantityAvailable")}:{" "}
          {formatNumber(product.quantity, lang)}{" "}
          {lang === "bn" ? product.unitBn : product.unitEn}
        </p>
        <Button
          asChild
          size="lg"
          className="mt-4 w-full"
          variant={isSold ? "secondary" : "default"}
          disabled={isSold}
        >
          <a href={`tel:${product.seller.phone}`}>
            <Phone className="h-4 w-4" />
            {t("marketplace.contactSeller")}
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}
