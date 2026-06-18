"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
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
import { HarvestFormDialog } from "@/components/farms/HarvestFormDialog";
import { EmptyTabState } from "@/components/farms/EmptyTabState";
import { FarmSectionHeader } from "@/components/farms/FarmSectionHeader";
import { useLanguage } from "@/hooks/useLanguage";
import { useFarms } from "@/context/FarmsContext";
import type { Farm } from "@/components/farms/farms-data";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { HARVEST_UNIT_KEYS } from "@/components/farms/farm-utils";
import type { HarvestFormValues } from "@/lib/farm-schemas";

interface FarmHarvestTabProps {
  farm: Farm;
}

export function FarmHarvestTab({ farm }: FarmHarvestTabProps) {
  const { lang, t } = useLanguage();
  const { updateFarm } = useFarms();
  const [dialogOpen, setDialogOpen] = useState(false);

  const totalRecords = farm.harvests.length;

  const handleAdd = (values: HarvestFormValues) => {
    updateFarm(farm.id, (f) => ({
      ...f,
      harvests: [
        { id: `h-${Date.now()}`, ...values },
        ...f.harvests,
      ],
      currentCropBn: values.cropBn,
      currentCropEn: values.cropEn,
    }));
  };

  const sortedHarvests = useMemo(
    () =>
      [...farm.harvests].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      ),
    [farm.harvests]
  );

  return (
    <div className="space-y-6">
      <FarmSectionHeader
        title={t("farms.tabHarvest")}
        description={t("farms.harvestDesc")}
        action={
          <Button size="lg" onClick={() => setDialogOpen(true)}>
            <Plus className="h-5 w-5" />
            {t("farms.addHarvest")}
          </Button>
        }
      />

      <Card className="sm:max-w-xs">
          <CardContent className="p-4">
            <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("farms.totalYieldSeason")}
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
              {formatNumber(totalRecords, lang)} {t("farms.harvestRecords")}
            </p>
          </CardContent>
      </Card>

      {farm.harvests.length === 0 ? (
        <EmptyTabState title={t("farms.noHarvest")} />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("farms.harvestTimeline")}</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("farms.colCrop")}</TableHead>
                  <TableHead>{t("farms.colDate")}</TableHead>
                  <TableHead>{t("farms.colQuantity")}</TableHead>
                  <TableHead>{t("farms.qualityGrade")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedHarvests.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">
                      {lang === "bn" ? record.cropBn : record.cropEn}
                    </TableCell>
                    <TableCell>{formatShortDate(record.date, lang)}</TableCell>
                    <TableCell className="font-mono">
                      {formatNumber(record.quantity, lang)}{" "}
                      {t(HARVEST_UNIT_KEYS[record.unit])}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{record.qualityGrade}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <HarvestFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleAdd}
      />
    </div>
  );
}
