"use client";

import { useState } from "react";
import { Plus, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FarmCard } from "@/components/farms/FarmCard";
import { FarmFormDialog } from "@/components/farms/FarmFormDialog";
import { FarmMapBoard } from "@/components/farms/FarmMapBoard";
import { EmptyTabState } from "@/components/farms/EmptyTabState";
import { useLanguage } from "@/hooks/useLanguage";
import { useFarms } from "@/context/FarmsContext";
import type { FarmFormValues } from "@/lib/farm-schemas";
import { toast } from "sonner";

export default function FarmsPage() {
  const { t } = useLanguage();
  const { farms, loading, addFarm } = useFarms();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [selectedMapFarmId, setSelectedMapFarmId] = useState<string | null>(null);

  const handleAdd = async (values: FarmFormValues) => {
    setSaving(true);
    try {
      const farm = await addFarm(values);
      if (farm) {
        toast.success(t("farms.farmSaved"));
        setDialogOpen(false);
      } else {
        toast.error(t("auth.toastError"));
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
            <Sprout className="h-5 w-5 text-krishi-canopy dark:text-krishi-sprout" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
              {t("pages.farms")}
            </h1>
            <p className="mt-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70 md:text-base">
              {t("pages.farmsDesc")}
            </p>
          </div>
        </div>
        <Button size="lg" onClick={() => setDialogOpen(true)} className="shrink-0">
          <Plus className="h-5 w-5" />
          {t("farms.addNewFarm")}
        </Button>
      </header>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-48 rounded-2xl" />
          ))}
        </div>
      ) : farms.length === 0 ? (
        <EmptyTabState
          title={t("farms.noFarms")}
          description={t("farms.noFarmsDesc")}
        />
      ) : (
        <>
          <FarmMapBoard
            farms={farms}
            selectedId={selectedMapFarmId ?? farms[0]?.id}
            onSelect={setSelectedMapFarmId}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {farms.map((farm) => (
              <FarmCard key={farm.id} farm={farm} />
            ))}
          </div>
        </>
      )}

      <FarmFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleAdd}
        mode="add"
        loading={saving}
      />
    </div>
  );
}
