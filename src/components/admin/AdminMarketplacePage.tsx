"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, X, Ban } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/components/admin/AdminShared";
import { adminListings, type AdminListing } from "@/components/admin/admin-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";

const FLAG_KEYS = {
  spam: "admin.flagSpam",
  fake: "admin.flagFake",
  wrong_price: "admin.flagWrongPrice",
} as const;

export function AdminMarketplacePage() {
  const { lang, t } = useLanguage();
  const [listings, setListings] = useState(adminListings);
  const [rejectItem, setRejectItem] = useState<AdminListing | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const filterByTab = (tab: string) => {
    if (tab === "pending") return listings.filter((l) => l.status === "pending");
    if (tab === "reported") return listings.filter((l) => l.status === "reported");
    return listings;
  };

  const approve = (id: string) => {
    setListings((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: "approved" as const } : l))
    );
    toast.success(t("admin.listingApproved"));
  };

  const reject = () => {
    if (!rejectItem) return;
    setListings((prev) =>
      prev.map((l) =>
        l.id === rejectItem.id ? { ...l, status: "rejected" as const } : l
      )
    );
    setRejectItem(null);
    setRejectReason("");
    toast.success(t("admin.listingRejected"));
  };

  const suspendSeller = (sellerId: string) => {
    toast.success(t("admin.sellerSuspended"));
    void sellerId;
  };

  const ListingCard = ({ listing }: { listing: AdminListing }) => (
    <div className="flex gap-4 rounded-lg border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface p-4">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
        <Image src={listing.imageUrl} alt="" fill className="object-cover" sizes="80px" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="font-medium">
              {lang === "bn" ? listing.productNameBn : listing.productNameEn}
            </p>
            <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {listing.sellerName} · ৳{formatNumber(listing.price, lang)}/{listing.unit}
            </p>
          </div>
          <Badge
            variant={
              listing.status === "reported"
                ? "danger"
                : listing.status === "pending"
                  ? "warning"
                  : "success"
            }
          >
            {listing.status}
          </Badge>
        </div>
        {listing.flagReason && (
          <p className="mt-2 text-xs text-krishi-danger">
            {t("admin.flagReason")}: {t(FLAG_KEYS[listing.flagReason])}
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          <Button size="sm" className="bg-krishi-leaf" onClick={() => approve(listing.id)}>
            <Check className="h-3.5 w-3.5" />
            {t("admin.approve")}
          </Button>
          <Button size="sm" variant="outline" onClick={() => setRejectItem(listing)}>
            <X className="h-3.5 w-3.5" />
            {t("admin.reject")}
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="border-krishi-danger/40 text-krishi-danger"
            onClick={() => suspendSeller(listing.sellerId)}
          >
            <Ban className="h-3.5 w-3.5" />
            {t("admin.suspendSeller")}
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <AdminPageHeader
        title={t("admin.navMarketplace")}
        description={t("admin.marketplaceDesc")}
      />

      <Tabs defaultValue="pending">
        <TabsList className="border border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface">
          <TabsTrigger value="pending">{t("admin.tabPending")}</TabsTrigger>
          <TabsTrigger value="reported">{t("admin.tabReported")}</TabsTrigger>
          <TabsTrigger value="all">{t("admin.tabAllListings")}</TabsTrigger>
        </TabsList>
        {(["pending", "reported", "all"] as const).map((tab) => (
          <TabsContent key={tab} value={tab} className="mt-4 space-y-3">
            {filterByTab(tab).length === 0 ? (
              <p className="py-8 text-center text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {t("admin.noListings")}
              </p>
            ) : (
              filterByTab(tab).map((l) => <ListingCard key={l.id} listing={l} />)
            )}
          </TabsContent>
        ))}
      </Tabs>

      <Dialog open={!!rejectItem} onOpenChange={() => setRejectItem(null)}>
        <DialogContent className="border-krishi-mist dark:border-krishi-dark-border bg-white dark:bg-krishi-dark-surface text-krishi-ink dark:text-krishi-dark-text">
          <DialogHeader>
            <DialogTitle>{t("admin.rejectListing")}</DialogTitle>
          </DialogHeader>
          <Textarea
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder={t("admin.rejectReason")}
            className="border-krishi-mist dark:border-krishi-dark-border bg-krishi-rice dark:bg-krishi-dark-bg"
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectItem(null)}>
              {t("common.cancel")}
            </Button>
            <Button onClick={reject}>{t("admin.reject")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
