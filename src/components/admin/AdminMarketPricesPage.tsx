"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Search, TrendingUp, Wheat } from "lucide-react";
import { AdminMarketPriceListCard } from "@/components/admin/AdminMarketPriceListCard";
import { AdminPageHeader, AdminPagination } from "@/components/admin/AdminShared";
import { loadMarketPrices, type AdminMarketPrice } from "@/components/admin/admin-data";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

const PAGE_SIZE = 6;

export function AdminMarketPricesPage() {
  const { lang, t } = useLanguage();
  const [prices, setPrices] = useState<AdminMarketPrice[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPrices(loadMarketPrices());
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return prices
      .filter((p) => {
        if (!q) return true;
        return (
          p.cropBn.includes(q) ||
          p.cropEn.toLowerCase().includes(q) ||
          p.marketBn.includes(q) ||
          p.marketEn.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }, [prices, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const trendingUp = prices.filter((p) => p.trend === "up").length;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navMarketPrices")}
        description={t("admin.marketPricesDesc")}
        action={
          <Button asChild className="gap-2 bg-krishi-canopy">
            <Link href="/admin/market-prices/create">
              <Plus className="h-4 w-4" />
              {t("admin.marketPriceCreate")}
            </Link>
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat icon={Wheat} label={t("admin.marketPricesCount")} value={formatNumber(prices.length, lang)} />
        <Stat icon={TrendingUp} label={t("admin.marketPriceTrendingUp")} value={formatNumber(trendingUp, lang)} />
        <Stat icon={Wheat} label={t("admin.marketPricesListed")} value={formatNumber(filtered.length, lang)} />
      </div>

      <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm">
        <CardHeader className="border-b border-krishi-mist bg-krishi-rice/50 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t("admin.searchPrices")}
              className="rounded-xl bg-white pl-9 dark:bg-krishi-dark-surface"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          {paged.length === 0 ? (
            <p className="py-16 text-center text-sm text-krishi-ink/50">{t("admin.noContentFound")}</p>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {paged.map((p) => (
                  <AdminMarketPriceListCard key={p.id} price={p} />
                ))}
              </div>
              <AdminPagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
                label={`${formatNumber(filtered.length, lang)} ${t("admin.marketPricesListed")}`}
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <Card className="rounded-2xl border-krishi-mist shadow-sm">
      <CardContent className="flex items-center gap-3 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs text-krishi-ink/60">{label}</p>
          <p className="font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
