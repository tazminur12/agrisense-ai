"use client";

import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SmartImage } from "@/components/shared/SmartImage";
import { formatNumber } from "@/lib/format-date";
import { MEDIA } from "@/lib/images/cdn";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface MarketplaceHeroProps {
  productCount: number;
  sellerCount: number;
  search: string;
  onSearchChange: (value: string) => void;
}

export function MarketplaceHero({
  productCount,
  sellerCount,
  search,
  onSearchChange,
}: MarketplaceHeroProps) {
  const { lang, t } = useLanguage();

  return (
    <section className="relative isolate min-h-[min(68svh,580px)] overflow-hidden">
      <SmartImage
        src={MEDIA.marketProduce(1920)}
        kind="hero"
        widthHint={1920}
        alt={t("publicNav.marketplace")}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,26,20,0.58)_0%,rgba(14,26,20,0.4)_40%,rgba(14,26,20,0.82)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgba(244,185,66,0.22)_0%,transparent_45%),radial-gradient(ellipse_at_85%_80%,rgba(63,140,95,0.2)_0%,transparent_40%)]"
      />

      <div className="relative z-10 mx-auto flex min-h-[min(68svh,580px)] w-full max-w-7xl flex-col justify-end px-4 pb-12 pt-28 sm:px-6 sm:pb-14 lg:justify-center lg:pb-16">
        <div className="max-w-2xl">
          <p
            className={cn(
              "text-sm font-semibold uppercase tracking-[0.18em] text-krishi-sun",
              lang === "bn" ? "tracking-[0.08em]" : "font-display-en"
            )}
          >
            AgriSense AI
          </p>
          <h1
            className={cn(
              "mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl",
              lang === "bn" ? "font-display-bn" : "font-display-en"
            )}
          >
            {t("publicNav.marketplace")}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {t("marketplace.heroSubtitle")}
          </p>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
            <p>
              <span className="font-data text-lg font-bold text-krishi-sun">
                {formatNumber(sellerCount, lang)}
              </span>{" "}
              {t("marketplace.sellersLabel")}
            </p>
            <p>
              <span className="font-data text-lg font-bold text-krishi-sun">
                {formatNumber(productCount, lang)}
              </span>{" "}
              {t("marketplace.listingsLabel")}
            </p>
          </div>

          <div className="mt-7 max-w-xl">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-krishi-canopy/60"
                aria-hidden
              />
              <Input
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t("marketplace.searchPlaceholder")}
                className="h-12 min-h-12 border-0 bg-white/95 pl-12 text-base text-krishi-ink shadow-[0_16px_40px_-16px_rgba(0,0,0,0.35)] placeholder:text-krishi-ink/40 focus-visible:ring-krishi-sun"
                aria-label={t("marketplace.searchPlaceholder")}
              />
            </div>
            <p className="mt-2.5 text-xs text-white/55">
              {t("marketplace.heroSearchHint")}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="h-12 min-h-12 w-full gap-2 bg-krishi-sun px-8 text-krishi-ink shadow-[0_12px_40px_-12px_rgba(244,185,66,0.65)] hover:bg-[#f7c65a] sm:w-auto"
            >
              <Link href="/register">
                {t("marketplace.sellCta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <p className="text-center text-sm text-white/60 sm:text-left">
              {t("marketplace.verifiedSellers")} · {t("marketplace.directFromFarm")}
            </p>
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-krishi-rice to-transparent dark:from-krishi-dark-bg"
      />
    </section>
  );
}
