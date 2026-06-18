"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  MapPin,
  Search,
  ShieldCheck,
  Store,
  Truck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatNumber } from "@/lib/format-date";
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
    <section className="relative overflow-hidden border-b border-krishi-mist bg-krishi-rice dark:border-krishi-dark-border dark:bg-krishi-dark-bg">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,185,66,0.16)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(63,140,95,0.1)_0%,transparent_45%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 md:py-12">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/25 bg-white/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-krishi-leaf backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/60 dark:text-krishi-sprout">
              <Store className="h-3.5 w-3.5" />
              {t("marketplace.heroBadge")}
            </span>

            <h1
              className={cn(
                "text-2xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-3xl md:text-4xl",
                lang === "bn" ? "font-display-bn" : "font-display-en"
              )}
            >
              {t("publicNav.marketplace")}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70 sm:mt-3 sm:text-base md:text-lg">
              {t("marketplace.heroSubtitle")}
            </p>

            <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
              <StatChip
                icon={Users}
                value={formatNumber(sellerCount, lang)}
                label={t("marketplace.sellersLabel")}
              />
              <StatChip
                icon={MapPin}
                value={formatNumber(productCount, lang)}
                label={t("marketplace.listingsLabel")}
              />
            </div>

            <div className="mt-5 hidden sm:block">
              <Button
                asChild
                size="lg"
                className="h-11 gap-2 bg-krishi-canopy shadow-md hover:bg-krishi-leaf"
              >
                <Link href="/register">
                  {t("marketplace.sellCta")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative lg:hidden">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40 dark:text-krishi-dark-text/40"
                aria-hidden
              />
              <Input
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t("marketplace.searchPlaceholder")}
                className="h-12 bg-white pl-10 text-base shadow-sm dark:bg-krishi-dark-surface"
                aria-label={t("marketplace.searchPlaceholder")}
              />
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              <TrustPill icon={ShieldCheck} label={t("marketplace.verifiedSellers")} />
              <TrustPill icon={Truck} label={t("marketplace.directFromFarm")} />
              <TrustPill icon={BadgePercent} label={t("marketplace.fairPrices")} />
            </div>

            <Button
              asChild
              size="lg"
              className="h-12 w-full gap-2 bg-krishi-canopy sm:hidden"
            >
              <Link href="/register">
                {t("marketplace.sellCta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatChip({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-krishi-mist/80 bg-white/70 px-3 py-1.5 text-xs font-medium text-krishi-ink/75 backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/70 dark:text-krishi-dark-text/75">
      <Icon className="h-3.5 w-3.5 shrink-0 text-krishi-leaf dark:text-krishi-sprout" />
      <span className="font-data font-bold text-krishi-canopy dark:text-krishi-sprout">
        {value}
      </span>
      <span>{label}</span>
    </div>
  );
}

function TrustPill({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <div className="flex min-h-[52px] items-center gap-2.5 rounded-xl border border-krishi-mist/80 bg-white/80 px-3 py-2.5 backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/10 text-krishi-canopy dark:text-krishi-sprout">
        <Icon className="h-4 w-4" aria-hidden />
      </div>
      <p className="text-xs font-medium leading-snug text-krishi-ink sm:text-sm dark:text-krishi-dark-text">
        {label}
      </p>
    </div>
  );
}
