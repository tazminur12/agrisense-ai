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
    <section className="relative overflow-hidden border-b border-krishi-mist/80 dark:border-krishi-dark-border">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(244,185,66,0.18)_0%,transparent_48%),radial-gradient(ellipse_at_85%_100%,rgba(27,77,62,0.12)_0%,transparent_50%)] dark:bg-[radial-gradient(ellipse_at_15%_0%,rgba(244,185,66,0.1)_0%,transparent_48%),radial-gradient(ellipse_at_85%_100%,rgba(63,140,95,0.14)_0%,transparent_50%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-0 h-56 w-56 rounded-full bg-krishi-sun/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-12">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/25 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-krishi-leaf shadow-sm backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/80 dark:text-krishi-sprout">
              <Store className="h-3.5 w-3.5" />
              {t("marketplace.heroBadge")}
            </span>

            <h1
              className={cn(
                "text-3xl font-bold leading-[1.1] tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-4xl lg:text-[2.75rem]",
                lang === "bn" ? "font-display-bn" : "font-display-en"
              )}
            >
              {t("publicNav.marketplace")}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70 sm:text-lg">
              {t("marketplace.heroSubtitle")}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:max-w-md">
              <StatCard
                icon={Users}
                value={formatNumber(sellerCount, lang)}
                label={t("marketplace.sellersLabel")}
              />
              <StatCard
                icon={MapPin}
                value={formatNumber(productCount, lang)}
                label={t("marketplace.listingsLabel")}
              />
            </div>

            <div className="mt-7 hidden sm:block">
              <Button
                asChild
                size="lg"
                className="h-12 gap-2 bg-krishi-canopy px-7 shadow-lg shadow-krishi-canopy/20 hover:bg-krishi-leaf"
              >
                <Link href="/register">
                  {t("marketplace.sellCta")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-krishi-mist/80 bg-white/90 p-4 shadow-lg shadow-krishi-canopy/5 backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/90 sm:p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("marketplace.searchPlaceholder")}
              </p>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-krishi-leaf dark:text-krishi-sprout"
                  aria-hidden
                />
                <Input
                  value={search}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={t("marketplace.searchPlaceholder")}
                  className="h-12 border-krishi-mist/80 bg-krishi-rice/50 pl-12 text-base shadow-inner dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50"
                  aria-label={t("marketplace.searchPlaceholder")}
                />
              </div>
              <p className="mt-3 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {t("marketplace.heroSearchHint")}
              </p>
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

function StatCard({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-xl border border-krishi-mist/80 bg-white/80 px-4 py-3.5 shadow-sm backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80">
      <div className="flex items-center gap-2.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/10 text-krishi-canopy dark:text-krishi-sprout">
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <p className="font-data text-xl font-bold leading-none text-krishi-canopy dark:text-krishi-sprout">
            {value}
          </p>
          <p className="mt-1 text-xs font-medium text-krishi-ink/55 dark:text-krishi-dark-text/55">
            {label}
          </p>
        </div>
      </div>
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
    <div className="flex min-h-[52px] items-center gap-2.5 rounded-xl border border-krishi-mist/80 bg-white/85 px-3 py-2.5 shadow-sm backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/85">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
        <Icon className="h-4 w-4" aria-hidden />
      </div>
      <p className="text-xs font-medium leading-snug text-krishi-ink sm:text-sm dark:text-krishi-dark-text">
        {label}
      </p>
    </div>
  );
}
