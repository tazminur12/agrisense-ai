"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Inbox,
  Package,
  Plus,
  Sparkles,
  Store,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AddListingDialog } from "@/components/marketplace/AddListingDialog";
import { MyListingsTab } from "@/components/marketplace/MyListingsTab";
import { BuyerRequestsTab } from "@/components/marketplace/BuyerRequestsTab";
import { useLanguage } from "@/hooks/useLanguage";
import { useMarketplace } from "@/context/MarketplaceContext";
import { formatNumber } from "@/lib/format-date";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export function MarketplaceManageView() {
  const { lang, t } = useLanguage();
  const {
    addListing,
    myListings,
    myBuyerRequests,
    loading,
  } = useMarketplace();
  const [listingOpen, setListingOpen] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [tab, setTab] = useState("my-listings");

  const pendingCount = myBuyerRequests.filter(
    (r) => r.status === "pending"
  ).length;

  const activeCount = myListings.filter((l) => l.status === "active").length;
  const soldCount = myListings.filter((l) => l.status === "sold").length;

  const potentialValue = useMemo(
    () =>
      myListings
        .filter((l) => l.status === "active")
        .reduce((sum, l) => sum + l.pricePerUnit * l.quantity, 0),
    [myListings]
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <div className="grid gap-3 sm:grid-cols-3">
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
        </div>
        <Skeleton className="h-72 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section
        className={cn(
          "relative overflow-hidden rounded-2xl border border-krishi-mist/80",
          "bg-gradient-to-br from-krishi-canopy via-[#1f5c4a] to-krishi-soil/90",
          "px-5 py-6 text-white sm:px-7 sm:py-8",
          "dark:border-krishi-dark-border"
        )}
      >
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-krishi-sun/25 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-krishi-sprout/20 blur-3xl"
          aria-hidden
        />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-krishi-sprout/90">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              {t("marketplace.manageBadge")}
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
              {t("marketplace.manageTitle")}
            </h1>
            <p className="max-w-xl text-sm text-white/75 sm:text-base">
              {t("marketplace.manageDesc")}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="min-h-[48px] border-0 bg-white/15 text-white hover:bg-white/25"
            >
              <Link href="/marketplace">
                <Store className="h-4 w-4" aria-hidden />
                {t("marketplace.browseMarketplace")}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
            <Button
              size="lg"
              className="min-h-[48px] border-0 bg-krishi-sun text-krishi-ink hover:bg-krishi-sun/90"
              onClick={() => setListingOpen(true)}
            >
              <Plus className="h-5 w-5" aria-hidden />
              {t("marketplace.listNewProduct")}
            </Button>
          </div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <StatCard
          icon={<Package className="h-5 w-5" aria-hidden />}
          label={t("marketplace.statActive")}
          value={formatNumber(activeCount, lang)}
          hint={t("marketplace.statActiveHint")}
        />
        <StatCard
          icon={<Inbox className="h-5 w-5" aria-hidden />}
          label={t("marketplace.statPending")}
          value={formatNumber(pendingCount, lang)}
          hint={t("marketplace.statPendingHint")}
          accent={pendingCount > 0}
        />
        <StatCard
          icon={<Store className="h-5 w-5" aria-hidden />}
          label={t("marketplace.statInventory")}
          value={`৳${formatNumber(Math.round(potentialValue), lang)}`}
          hint={
            soldCount > 0
              ? t("marketplace.statSoldHint").replace(
                  "{count}",
                  formatNumber(soldCount, lang)
                )
              : t("marketplace.statInventoryHint")
          }
        />
      </section>

      <Tabs value={tab} onValueChange={setTab} className="space-y-4">
        <TabsList className="h-auto w-full justify-start gap-1 rounded-2xl border border-krishi-mist bg-white/80 p-1.5 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80">
          <TabsTrigger
            value="my-listings"
            className="min-h-[44px] flex-1 rounded-xl data-[state=active]:bg-krishi-canopy data-[state=active]:text-white sm:flex-none sm:px-5 dark:data-[state=active]:bg-krishi-leaf dark:data-[state=active]:text-krishi-dark-bg"
          >
            {t("marketplace.tabMyListings")}
            <span className="ml-1.5 font-mono text-xs opacity-80">
              {formatNumber(myListings.length, lang)}
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="buyer-requests"
            className="min-h-[44px] flex-1 rounded-xl data-[state=active]:bg-krishi-canopy data-[state=active]:text-white sm:flex-none sm:px-5 dark:data-[state=active]:bg-krishi-leaf dark:data-[state=active]:text-krishi-dark-bg"
          >
            {t("marketplace.tabBuyerRequests")}
            {pendingCount > 0 && (
              <span className="ml-1.5 rounded-full bg-krishi-sun px-1.5 py-0.5 text-xs font-bold text-krishi-ink">
                {formatNumber(pendingCount, lang)}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="my-listings" className="mt-0 outline-none">
          <MyListingsTab />
        </TabsContent>

        <TabsContent value="buyer-requests" className="mt-0 outline-none">
          <BuyerRequestsTab />
        </TabsContent>
      </Tabs>

      <AddListingDialog
        open={listingOpen}
        onOpenChange={setListingOpen}
        submitting={publishing}
        onSubmit={async (values, images) => {
          setPublishing(true);
          try {
            const listing = await addListing(values, images);
            if (!listing) {
              toast.error(t("auth.toastError"));
              return;
            }
            toast.success(t("marketplace.listingPublished"));
            setListingOpen(false);
            setTab("my-listings");
          } finally {
            setPublishing(false);
          }
        }}
      />
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
  accent,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  hint: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-krishi-mist bg-white p-4",
        "dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        accent && "ring-1 ring-krishi-sun/50"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {label}
          </p>
          <p className="font-mono text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text">
            {value}
          </p>
          <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {hint}
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
          {icon}
        </div>
      </div>
    </div>
  );
}
