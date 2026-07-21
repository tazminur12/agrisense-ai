"use client";

import Link from "next/link";
import Image from "next/image";
import {
  AlertTriangle,
  ChevronRight,
  Eye,
  Leaf,
  MapPin,
  MessageCircle,
  User,
} from "lucide-react";
import type { AdminListing } from "@/components/admin/admin-data";
import {
  formatListingPrice,
  FLAG_KEYS,
  STATUS_KEYS,
  STATUS_VARIANT,
} from "@/components/admin/admin-marketplace-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface AdminListingListCardProps {
  listing: AdminListing;
  priority?: boolean;
}

export function AdminListingListCard({ listing, priority }: AdminListingListCardProps) {
  const { lang, t } = useLanguage();
  const name = lang === "bn" ? listing.productNameBn : listing.productNameEn;
  const category = lang === "bn" ? listing.categoryBn : listing.categoryEn;
  const location = lang === "bn" ? listing.locationBn : listing.locationEn;

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:border-krishi-leaf/40 hover:shadow-md dark:bg-krishi-dark-surface",
        listing.status === "reported"
          ? "border-krishi-danger/30 dark:border-krishi-danger/40"
          : listing.status === "pending"
            ? "border-krishi-sun/40 dark:border-krishi-sun/30"
            : "border-krishi-mist dark:border-krishi-dark-border",
        priority && "ring-2 ring-krishi-sun/30"
      )}
    >
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-krishi-sun/10 blur-2xl"
        aria-hidden
      />

      <div className="relative flex flex-col sm:flex-row">
        <Link
          href={`/admin/marketplace/${listing.id}`}
          className="relative aspect-[4/3] w-full shrink-0 overflow-hidden sm:w-44 md:w-52"
        >
          <Image
            src={listing.imageUrl}
            alt={name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, 208px"
            priority={priority}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-krishi-ink/50 via-transparent to-transparent" />
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            <Badge variant={STATUS_VARIANT[listing.status]}>
              {t(STATUS_KEYS[listing.status])}
            </Badge>
            {listing.isOrganic && (
              <Badge variant="success" className="gap-1">
                <Leaf className="h-3 w-3" />
                {t("admin.listingOrganic")}
              </Badge>
            )}
          </div>
        </Link>

        <div className="flex min-w-0 flex-1 flex-col p-4">
          <div className="mb-2 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <Link
                href={`/admin/marketplace/${listing.id}`}
                className="line-clamp-2 font-semibold text-krishi-ink transition-colors hover:text-krishi-canopy dark:text-krishi-dark-text dark:hover:text-krishi-sprout"
              >
                {name}
              </Link>
              <p className="mt-1 font-mono text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
                {formatListingPrice(listing.price, listing.unit, lang)}
              </p>
            </div>
          </div>

          <div className="space-y-1 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
            <p className="flex items-center gap-2">
              <User className="h-3.5 w-3.5 shrink-0" />
              <Link
                href={`/admin/users/${listing.sellerId}`}
                className="truncate hover:text-krishi-canopy dark:hover:text-krishi-sprout"
              >
                {listing.sellerName}
              </Link>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{location}</span>
              <span className="text-krishi-ink/30">·</span>
              <span>{category}</span>
            </p>
          </div>

          {listing.flagReason && (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-krishi-danger">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              {t("admin.flagReason")}: {t(FLAG_KEYS[listing.flagReason])}
            </p>
          )}

          <div className="mt-auto flex items-center justify-between border-t border-krishi-mist/80 pt-3 dark:border-krishi-dark-border">
            <div className="flex items-center gap-3 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
              <span className="inline-flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" />
                {formatNumber(listing.viewCount, lang)}
              </span>
              <span className="inline-flex items-center gap-1">
                <MessageCircle className="h-3.5 w-3.5" />
                {formatNumber(listing.inquiryCount, lang)}
              </span>
              <span>{formatRelativeTime(listing.submittedAt, lang)}</span>
            </div>
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="h-8 gap-1 px-2 text-krishi-canopy dark:text-krishi-sprout"
            >
              <Link href={`/admin/marketplace/${listing.id}`}>
                {t("admin.viewDetails")}
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
