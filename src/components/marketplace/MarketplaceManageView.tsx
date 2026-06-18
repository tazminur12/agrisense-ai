"use client";

import { useState } from "react";
import { Plus, Settings2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { AddListingDialog } from "@/components/marketplace/AddListingDialog";
import { MyListingsTab } from "@/components/marketplace/MyListingsTab";
import { BuyerRequestsTab } from "@/components/marketplace/BuyerRequestsTab";
import { useLanguage } from "@/hooks/useLanguage";
import { useMarketplace } from "@/context/MarketplaceContext";
import { toast } from "sonner";

export function MarketplaceManageView() {
  const { t } = useLanguage();
  const { addListing, myBuyerRequests } = useMarketplace();
  const [listingOpen, setListingOpen] = useState(false);

  const pendingCount = myBuyerRequests.filter(
    (r) => r.status === "pending"
  ).length;

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
            <Settings2 className="h-5 w-5 text-krishi-canopy dark:text-krishi-sprout" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
              {t("marketplace.manageTitle")}
            </h1>
            <p className="mt-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70 md:text-base">
              {t("marketplace.manageDesc")}
            </p>
          </div>
        </div>
        <Button size="lg" onClick={() => setListingOpen(true)} className="shrink-0">
          <Plus className="h-5 w-5" />
          {t("marketplace.listNewProduct")}
        </Button>
      </header>

      <Tabs defaultValue="my-listings">
        <TabsList>
          <TabsTrigger value="my-listings">
            {t("marketplace.tabMyListings")}
          </TabsTrigger>
          <TabsTrigger value="buyer-requests">
            {t("marketplace.tabBuyerRequests")}
            {pendingCount > 0 && (
              <span className="ml-1.5 rounded-full bg-krishi-sun px-1.5 py-0.5 text-xs font-bold text-krishi-ink">
                {pendingCount}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="my-listings">
          <MyListingsTab />
        </TabsContent>

        <TabsContent value="buyer-requests">
          <BuyerRequestsTab />
        </TabsContent>
      </Tabs>

      <AddListingDialog
        open={listingOpen}
        onOpenChange={setListingOpen}
        onSubmit={(values, images) => {
          addListing(values, images);
          toast.success(t("marketplace.listingPublished"));
        }}
      />
    </div>
  );
}
