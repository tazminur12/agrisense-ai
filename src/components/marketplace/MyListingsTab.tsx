"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ExternalLink,
  PackageCheck,
  Store,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyTabState } from "@/components/farms/EmptyTabState";
import { useLanguage } from "@/hooks/useLanguage";
import { useMarketplace } from "@/context/MarketplaceContext";
import {
  CATEGORY_KEYS,
  formatPrice,
  STATUS_KEYS,
} from "@/components/marketplace/marketplace-utils";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function MyListingsTab() {
  const { lang, t } = useLanguage();
  const { myListings, updateListingStatus, deleteListing } = useMarketplace();

  if (myListings.length === 0) {
    return (
      <EmptyTabState
        title={t("marketplace.noMyListings")}
        description={t("marketplace.noMyListingsDesc")}
      />
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {myListings.map((listing) => {
        const name = lang === "bn" ? listing.nameBn : listing.nameEn;
        const thumb = listing.images[0];

        return (
          <article
            key={listing.id}
            className={cn(
              "group overflow-hidden rounded-2xl border border-krishi-mist bg-white",
              "shadow-[0_1px_0_rgba(28,38,32,0.04)] transition-all duration-200",
              "hover:-translate-y-0.5 hover:border-krishi-leaf/30 hover:shadow-md",
              "dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
            )}
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-krishi-mist/40 dark:bg-krishi-dark-border/40">
              {thumb ? (
                <Image
                  src={thumb}
                  alt={name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, 33vw"
                  unoptimized={thumb.startsWith("blob:")}
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Store className="h-8 w-8 text-krishi-leaf/40" aria-hidden />
                </div>
              )}
              <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                <Badge
                  variant={
                    listing.status === "active"
                      ? "success"
                      : listing.status === "sold"
                        ? "secondary"
                        : "warning"
                  }
                >
                  {t(STATUS_KEYS[listing.status])}
                </Badge>
                <Badge variant="outline" className="bg-white/90 backdrop-blur-sm dark:bg-krishi-dark-surface/90">
                  {t(CATEGORY_KEYS[listing.category])}
                </Badge>
              </div>
            </div>

            <div className="space-y-3 p-4">
              <div>
                <h3 className="line-clamp-1 text-base font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {name}
                </h3>
                <p className="mt-1 font-mono text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
                  {formatPrice(
                    listing.pricePerUnit,
                    listing.unitBn,
                    listing.unitEn,
                    lang
                  )}
                </p>
                <p className="mt-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                  {formatNumber(listing.quantity, lang)}{" "}
                  {lang === "bn" ? listing.unitBn : listing.unitEn}
                  {" · "}
                  {formatShortDate(listing.createdAt, lang)}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button asChild size="sm" variant="outline" className="min-h-[40px]">
                  <Link href={`/marketplace/${listing.id}`}>
                    <ExternalLink className="h-4 w-4" aria-hidden />
                    {t("marketplace.view")}
                  </Link>
                </Button>
                {listing.status === "active" && (
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    className="min-h-[40px]"
                    onClick={async () => {
                      const ok = await updateListingStatus(listing.id, "sold");
                      if (ok) toast.success(t("marketplace.markedSold"));
                      else toast.error(t("auth.toastError"));
                    }}
                  >
                    <PackageCheck className="h-4 w-4" aria-hidden />
                    {t("marketplace.markSold")}
                  </Button>
                )}
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="min-h-[40px] text-krishi-danger hover:bg-krishi-danger/10 hover:text-krishi-danger"
                  aria-label={t("marketplace.deleteListing")}
                  onClick={async () => {
                    const ok = await deleteListing(listing.id);
                    if (ok) toast.success(t("marketplace.listingDeleted"));
                    else toast.error(t("auth.toastError"));
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
