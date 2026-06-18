"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FarmOverviewTab } from "@/components/farms/FarmOverviewTab";
import { FarmExpensesTab } from "@/components/farms/FarmExpensesTab";
import { FarmWorkersTab } from "@/components/farms/FarmWorkersTab";
import { FarmHarvestTab } from "@/components/farms/FarmHarvestTab";
import { FarmInventoryTab } from "@/components/farms/FarmInventoryTab";
import { useLanguage } from "@/hooks/useLanguage";
import { useFarms } from "@/context/FarmsContext";
import { formatLandSize } from "@/components/farms/farm-utils";

interface FarmDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function FarmDetailPage({ params }: FarmDetailPageProps) {
  const { id } = use(params);
  const { lang, t } = useLanguage();
  const { getFarm } = useFarms();
  const farm = getFarm(id);

  if (!farm) {
    return (
      <div className="py-16 text-center">
        <p className="text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {t("farms.farmNotFound")}
        </p>
        <Link
          href="/farms"
          className="mt-4 inline-flex items-center gap-2 text-krishi-leaf hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("farms.backToFarms")}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/farms"
          className="mb-4 inline-flex min-h-[44px] items-center gap-2 text-sm text-krishi-leaf hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-sm dark:focus-visible:ring-offset-krishi-dark-bg"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("farms.backToFarms")}
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
          {farm.name}
        </h1>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            {farm.location}
          </span>
          <span>·</span>
          <span className="font-mono">
            {formatLandSize(farm.landSize, farm.landUnit, lang, t)}
          </span>
        </p>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">{t("farms.tabOverview")}</TabsTrigger>
          <TabsTrigger value="expenses">{t("farms.tabExpenses")}</TabsTrigger>
          <TabsTrigger value="workers">{t("farms.tabWorkers")}</TabsTrigger>
          <TabsTrigger value="harvest">{t("farms.tabHarvest")}</TabsTrigger>
          <TabsTrigger value="inventory">{t("farms.tabInventory")}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <FarmOverviewTab farm={farm} />
        </TabsContent>
        <TabsContent value="expenses">
          <FarmExpensesTab farm={farm} />
        </TabsContent>
        <TabsContent value="workers">
          <FarmWorkersTab farm={farm} />
        </TabsContent>
        <TabsContent value="harvest">
          <FarmHarvestTab farm={farm} />
        </TabsContent>
        <TabsContent value="inventory">
          <FarmInventoryTab farm={farm} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
