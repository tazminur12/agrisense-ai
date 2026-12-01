"use client";

import { use, useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Phone, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProductGallery } from "@/components/marketplace/ProductGallery";
import { BuyerRequestDialog } from "@/components/marketplace/BuyerRequestDialog";
import { MarketplaceReviewsSection } from "@/components/marketplace/MarketplaceReviewsSection";
import { SellerTrustBadges } from "@/components/marketplace/SellerTrustBadges";
import { SimilarProducts } from "@/components/marketplace/SimilarProducts";
import { useLanguage } from "@/hooks/useLanguage";
import { useMarketplace } from "@/context/MarketplaceContext";
import { useReviews } from "@/context/ReviewsContext";
import {
  CATEGORY_KEYS,
  formatPrice,
  STATUS_KEYS,
} from "@/components/marketplace/marketplace-utils";
import { formatNumber } from "@/lib/format-date";
import { toast } from "sonner";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function PublicProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = use(params);
  const { lang, t } = useLanguage();
  const { getListing, addBuyerRequest, loading } = useMarketplace();
  const { getTrustSummary } = useReviews();
  const [requestOpen, setRequestOpen] = useState(false);

  const product = getListing(id);
  const trust = product
    ? getTrustSummary(product.seller.id)
    : { rating: 0, reviewCount: 0 };

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="h-64 animate-pulse rounded-2xl bg-krishi-mist/50 dark:bg-krishi-dark-border/40" />
      </main>
    );
  }

  if (!product) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
        <p className="text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {t("marketplace.productNotFound")}
        </p>
        <Link
          href="/marketplace"
          className="mt-4 inline-flex items-center gap-2 text-krishi-leaf hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("marketplace.backToMarketplace")}
        </Link>
      </main>
    );
  }

  const name = lang === "bn" ? product.nameBn : product.nameEn;
  const description =
    lang === "bn" ? product.descriptionBn : product.descriptionEn;
  const location = lang === "bn" ? product.locationBn : product.locationEn;
  const sellerLocation =
    lang === "bn" ? product.seller.locationBn : product.seller.locationEn;
  const isSold = product.status === "sold";

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 md:py-12">
      <Link
        href="/marketplace"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm text-krishi-leaf hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("marketplace.backToMarketplace")}
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        <ProductGallery images={product.images} alt={name} />

        <div className="space-y-6">
          <div>
            <Badge variant="outline" className="mb-2">
              {t(CATEGORY_KEYS[product.category])}
            </Badge>
            <h1 className="text-2xl font-semibold text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
              {name}
            </h1>
            <p className="mt-2 font-mono text-2xl font-bold text-krishi-canopy dark:text-krishi-sprout">
              {formatPrice(
                product.pricePerUnit,
                product.unitBn,
                product.unitEn,
                lang
              )}
            </p>
            <p className="mt-2 flex items-center gap-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
              <MapPin className="h-4 w-4" aria-hidden />
              {location}
            </p>
            <p className="mt-1 text-sm">
              {t("marketplace.quantityAvailable")}:{" "}
              <span className="font-mono font-semibold">
                {formatNumber(product.quantity, lang)}{" "}
                {lang === "bn" ? product.unitBn : product.unitEn}
              </span>
            </p>
            {isSold && (
              <Badge variant="secondary" className="mt-2">
                {t(STATUS_KEYS.sold)}
              </Badge>
            )}
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-krishi-canopy dark:text-krishi-sprout">
              {t("marketplace.description")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
              {description}
            </p>
          </div>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">
                {t("marketplace.sellerInfo")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link
                href={`/profile/${product.seller.id}`}
                className="font-semibold text-krishi-leaf hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-sm"
              >
                {product.seller.name}
              </Link>
              <SellerTrustBadges
                rating={
                  trust.reviewCount > 0 ? trust.rating : product.seller.rating
                }
                reviewCount={
                  trust.reviewCount > 0
                    ? trust.reviewCount
                    : product.seller.reviewCount
                }
                verified={product.seller.verified}
              />
              <p className="flex items-center gap-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {sellerLocation}
              </p>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <a href={`tel:${product.seller.phone}`}>
                  <Phone className="h-4 w-4" />
                  {product.seller.phone}
                </a>
              </Button>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="flex-1"
              disabled={isSold}
              onClick={() => setRequestOpen(true)}
            >
              <MessageSquare className="h-5 w-5" />
              {t("marketplace.sendBuyerRequest")}
            </Button>
            {!isSold && (
              <Button asChild size="lg" variant="secondary" className="flex-1">
                <a href={`tel:${product.seller.phone}`}>
                  <Phone className="h-5 w-5" />
                  {t("marketplace.contactSeller")}
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>

      <MarketplaceReviewsSection
        sellerId={product.seller.id}
        listingId={product.id}
      />

      <SimilarProducts product={product} />

      <BuyerRequestDialog
        open={requestOpen}
        onOpenChange={setRequestOpen}
        productName={name}
        onSubmit={async (values) => {
          const ok = await addBuyerRequest(product.id, {
            buyerName: values.buyerName,
            quantityWanted: values.quantityWanted,
            message: values.message,
            contactPhone: values.contactPhone,
            contactEmail: values.contactEmail || undefined,
          });
          if (ok) toast.success(t("marketplace.requestSent"));
          else toast.error(t("auth.toastError"));
        }}
      />
    </main>
  );
}
