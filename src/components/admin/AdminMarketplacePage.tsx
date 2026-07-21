"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Clock,
  Flag,
  CheckCircle2,
  Filter,
} from "lucide-react";
import { AdminListingListCard } from "@/components/admin/AdminListingListCard";
import { AdminPageHeader, AdminPagination } from "@/components/admin/AdminShared";
import {
  getListingCategories,
  loadAdminListings,
  type AdminListing,
} from "@/components/admin/admin-data";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { ListingModerationStatus } from "@/types/admin";

const PAGE_SIZE = 5;

type QuickTab = "all" | "pending" | "reported" | "approved";

export function AdminMarketplacePage() {
  const { lang, t } = useLanguage();
  const [listings, setListings] = useState<AdminListing[]>([]);
  const [quickTab, setQuickTab] = useState<QuickTab>("pending");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setListings(loadAdminListings());
  }, []);

  const categories = useMemo(() => getListingCategories(listings), [listings]);

  const stats = useMemo(
    () => ({
      total: listings.length,
      pending: listings.filter((l) => l.status === "pending").length,
      reported: listings.filter((l) => l.status === "reported").length,
      approved: listings.filter((l) => l.status === "approved").length,
    }),
    [listings]
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return listings
      .filter((l) => {
        const matchSearch =
          !q ||
          l.productNameEn.toLowerCase().includes(q) ||
          l.productNameBn.includes(q) ||
          l.sellerName.toLowerCase().includes(q) ||
          l.locationEn.toLowerCase().includes(q);
        const matchTab =
          quickTab === "all" ||
          l.status === (quickTab as ListingModerationStatus);
        const matchCategory =
          categoryFilter === "all" || l.categoryEn === categoryFilter;
        return matchSearch && matchTab && matchCategory;
      })
      .sort(
        (a, b) =>
          new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
      );
  }, [listings, search, quickTab, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const quickTabs: { id: QuickTab; label: string; count: number; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "pending", label: t("admin.tabPending"), count: stats.pending, icon: Clock },
    { id: "reported", label: t("admin.tabReported"), count: stats.reported, icon: Flag },
    { id: "approved", label: t("admin.tabApproved"), count: stats.approved, icon: CheckCircle2 },
    { id: "all", label: t("admin.tabAllListings"), count: stats.total, icon: ShoppingBag },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navMarketplace")}
        description={t("admin.marketplaceDescExtended")}
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatMini
          icon={ShoppingBag}
          label={t("admin.listingTotalCount")}
          value={formatNumber(stats.total, lang)}
          accent="bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
        />
        <StatMini
          icon={Clock}
          label={t("admin.listingPendingCount")}
          value={formatNumber(stats.pending, lang)}
          accent="bg-krishi-sun/20 text-krishi-soil"
        />
        <StatMini
          icon={Flag}
          label={t("admin.listingReportedCount")}
          value={formatNumber(stats.reported, lang)}
          accent="bg-krishi-danger/10 text-krishi-danger"
        />
        <StatMini
          icon={CheckCircle2}
          label={t("admin.listingApprovedCount")}
          value={formatNumber(stats.approved, lang)}
          accent="bg-krishi-sprout/20 text-krishi-canopy dark:text-krishi-sprout"
        />
      </div>

      <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm">
        <CardHeader className="space-y-4 border-b border-krishi-mist bg-krishi-rice/50 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
              {t("admin.listingModerationQueue")}
            </p>
            <div className="flex flex-wrap gap-2">
              {quickTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setQuickTab(tab.id);
                      setPage(1);
                    }}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                      quickTab === tab.id
                        ? "border-krishi-canopy bg-krishi-canopy text-white dark:border-krishi-leaf dark:bg-krishi-leaf"
                        : "border-krishi-mist bg-white text-krishi-ink/70 hover:border-krishi-leaf/50 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text/70"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                    <span
                      className={cn(
                        "font-mono text-xs",
                        quickTab === tab.id
                          ? "text-white/80"
                          : "text-krishi-ink/45 dark:text-krishi-dark-text/45"
                      )}
                    >
                      {formatNumber(tab.count, lang)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40 dark:text-krishi-dark-text/40" />
              <Input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder={t("admin.searchListings")}
                className="rounded-xl bg-white pl-9 dark:bg-krishi-dark-surface"
              />
            </div>
            <Select
              value={categoryFilter}
              onValueChange={(v) => {
                setCategoryFilter(v);
                setPage(1);
              }}
            >
              <SelectTrigger className="rounded-xl bg-white sm:w-44 dark:bg-krishi-dark-surface">
                <Filter className="mr-2 h-4 w-4 shrink-0 opacity-50" />
                <SelectValue placeholder={t("admin.listingCategory")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("admin.filterAll")}</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {formatNumber(filtered.length, lang)} {t("admin.listingsListed")}
          </p>
        </CardHeader>

        <CardContent className="p-4">
          {paged.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="mb-3 h-10 w-10 text-krishi-ink/20 dark:text-krishi-dark-text/20" />
              <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {t("admin.noListings")}
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {paged.map((listing, i) => (
                  <AdminListingListCard
                    key={listing.id}
                    listing={listing}
                    priority={i === 0 && page === 1}
                  />
                ))}
              </div>
              <AdminPagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
                label={`${formatNumber(filtered.length, lang)} ${t("admin.listingsListed")}`}
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatMini({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <Card className="rounded-2xl border-krishi-mist shadow-sm">
      <CardContent className="flex items-center gap-3 p-4">
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            accent
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {label}
          </p>
          <p className="font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
