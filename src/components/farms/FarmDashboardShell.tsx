"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { FarmDashboardHeader } from "@/components/farms/FarmDashboardHeader";
import { FarmDashboardSidebar } from "@/components/farms/FarmDashboardSidebar";
import { FarmFormDialog } from "@/components/farms/FarmFormDialog";
import type { Farm } from "@/components/farms/farms-data";
import { useFarms } from "@/context/FarmsContext";
import { useLanguage } from "@/hooks/useLanguage";
import type { FarmFormValues } from "@/lib/farm-schemas";

interface FarmDashboardShellProps {
  farm: Farm;
  children: React.ReactNode;
}

export function FarmDashboardShell({ farm, children }: FarmDashboardShellProps) {
  const { t } = useLanguage();
  const { updateFarmMeta } = useFarms();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleEdit = async (values: FarmFormValues) => {
    setSaving(true);
    try {
      const ok = await updateFarmMeta(farm.id, values);
      if (ok) setEditOpen(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <FarmDashboardHeader farm={farm} onEdit={() => setEditOpen(true)} />

      <div className="flex gap-6 lg:gap-8">
        <aside className="hidden w-56 shrink-0 lg:block">
          <div className="sticky top-24 rounded-xl border border-krishi-mist bg-white p-3 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            <FarmDashboardSidebar farmId={farm.id} />
          </div>
        </aside>

        <div className="min-w-0 flex-1 space-y-4">
          <div className="flex items-center gap-2 lg:hidden">
            <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  aria-label={t("farms.openFarmNav")}
                >
                  <Menu className="h-4 w-4" />
                  {t("farms.farmMenu")}
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-72 p-4"
                closeLabel={t("common.closeMenu")}
              >
                <FarmDashboardSidebar
                  farmId={farm.id}
                  onNavigate={() => setMobileNavOpen(false)}
                />
              </SheetContent>
            </Sheet>
          </div>

          {children}
        </div>
      </div>

      <FarmFormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        onSubmit={handleEdit}
        initialValues={farm}
        mode="edit"
        loading={saving}
      />
    </div>
  );
}
