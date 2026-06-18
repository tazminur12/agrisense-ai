"use client";

import { useState } from "react";
import { Plus, AlertTriangle } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { InventoryFormDialog } from "@/components/farms/InventoryFormDialog";
import { EmptyTabState } from "@/components/farms/EmptyTabState";
import { FarmSectionHeader } from "@/components/farms/FarmSectionHeader";
import { useLanguage } from "@/hooks/useLanguage";
import { useFarms } from "@/context/FarmsContext";
import type { Farm } from "@/components/farms/farms-data";
import { formatNumber } from "@/lib/format-date";
import { INVENTORY_CATEGORY_KEYS } from "@/components/farms/farm-utils";
import type { InventoryFormValues } from "@/lib/farm-schemas";
import { cn } from "@/lib/utils";

interface FarmInventoryTabProps {
  farm: Farm;
}

export function FarmInventoryTab({ farm }: FarmInventoryTabProps) {
  const { lang, t } = useLanguage();
  const { updateFarm } = useFarms();
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleAdd = (values: InventoryFormValues) => {
    updateFarm(farm.id, (f) => ({
      ...f,
      inventory: [...f.inventory, { id: `inv-${Date.now()}`, ...values }],
    }));
  };

  return (
    <div className="space-y-6">
      <FarmSectionHeader
        title={t("farms.tabInventory")}
        description={t("farms.inventoryDesc")}
        action={
          <Button size="lg" onClick={() => setDialogOpen(true)}>
            <Plus className="h-5 w-5" />
            {t("farms.addItem")}
          </Button>
        }
      />

      {farm.inventory.length === 0 ? (
        <EmptyTabState title={t("farms.noInventory")} />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("farms.inventoryList")}</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("farms.colItemName")}</TableHead>
                  <TableHead>{t("farms.colCategory")}</TableHead>
                  <TableHead>{t("farms.colQuantity")}</TableHead>
                  <TableHead>{t("farms.colUnit")}</TableHead>
                  <TableHead>{t("farms.stockStatus")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {farm.inventory.map((item) => {
                  const isLow = item.quantity <= item.lowStockThreshold;
                  const name = lang === "bn" ? item.nameBn : item.nameEn;
                  const unit = lang === "bn" ? item.unitBn : item.unitEn;

                  return (
                    <TableRow
                      key={item.id}
                      className={cn(isLow && "bg-krishi-danger/5 dark:bg-krishi-danger/10")}
                    >
                      <TableCell className="font-medium">{name}</TableCell>
                      <TableCell>
                        {t(INVENTORY_CATEGORY_KEYS[item.category])}
                      </TableCell>
                      <TableCell className="font-mono">
                        {formatNumber(item.quantity, lang)}
                      </TableCell>
                      <TableCell>{unit}</TableCell>
                      <TableCell>
                        {isLow ? (
                          <Badge variant="danger" className="gap-1">
                            <AlertTriangle className="h-3 w-3" aria-hidden />
                            {t("farms.lowStock")}
                          </Badge>
                        ) : (
                          <Badge variant="success">{t("farms.inStock")}</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <InventoryFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleAdd}
      />
    </div>
  );
}
