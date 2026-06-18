"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { WorkerFormDialog } from "@/components/farms/WorkerFormDialog";
import { EmptyTabState } from "@/components/farms/EmptyTabState";
import { FarmSectionHeader } from "@/components/farms/FarmSectionHeader";
import { useLanguage } from "@/hooks/useLanguage";
import { useFarms } from "@/context/FarmsContext";
import type { Farm } from "@/components/farms/farms-data";
import { formatCurrency } from "@/components/farms/farm-utils";
import type { WorkerFormValues } from "@/lib/farm-schemas";

interface FarmWorkersTabProps {
  farm: Farm;
}

export function FarmWorkersTab({ farm }: FarmWorkersTabProps) {
  const { lang, t } = useLanguage();
  const { updateFarm } = useFarms();
  const [dialogOpen, setDialogOpen] = useState(false);

  const activeWorkers = farm.workers.filter((w) => w.status === "active");

  const handleAdd = (values: WorkerFormValues) => {
    updateFarm(farm.id, (f) => ({
      ...f,
      workers: [
        ...f.workers,
        {
          id: `w-${Date.now()}`,
          ...values,
          presentToday: false,
        },
      ],
    }));
  };

  const toggleAttendance = (workerId: string, present: boolean) => {
    updateFarm(farm.id, (f) => ({
      ...f,
      workers: f.workers.map((w) =>
        w.id === workerId ? { ...w, presentToday: present } : w
      ),
    }));
  };

  return (
    <div className="space-y-6">
      <FarmSectionHeader
        title={t("farms.tabWorkers")}
        description={t("farms.workersDesc")}
        action={
          <Button size="lg" onClick={() => setDialogOpen(true)}>
            <Plus className="h-5 w-5" />
            {t("farms.addWorker")}
          </Button>
        }
      />

      {farm.workers.length === 0 ? (
        <EmptyTabState title={t("farms.noWorkers")} />
      ) : (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t("farms.workerList")}</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("farms.workerName")}</TableHead>
                    <TableHead>{t("farms.colRole")}</TableHead>
                    <TableHead className="hidden sm:table-cell">{t("farms.phone")}</TableHead>
                    <TableHead>{t("farms.dailyWage")}</TableHead>
                    <TableHead>{t("farms.status")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {farm.workers.map((worker) => (
                    <TableRow key={worker.id}>
                      <TableCell className="font-medium">{worker.name}</TableCell>
                      <TableCell>
                        {lang === "bn" ? worker.roleBn : worker.roleEn}
                      </TableCell>
                      <TableCell className="hidden font-mono text-sm sm:table-cell">
                        {worker.phone}
                      </TableCell>
                      <TableCell className="font-mono">
                        {formatCurrency(worker.dailyWage, lang)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={worker.status === "active" ? "success" : "secondary"}
                        >
                          {worker.status === "active"
                            ? t("farms.active")
                            : t("farms.inactive")}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {activeWorkers.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{t("farms.attendanceToday")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {activeWorkers.map((worker) => (
                  <label
                    key={worker.id}
                    className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border border-krishi-mist p-3 dark:border-krishi-dark-border"
                  >
                    <Checkbox
                      checked={worker.presentToday}
                      onCheckedChange={(checked) =>
                        toggleAttendance(worker.id, checked === true)
                      }
                      aria-label={`${worker.name} — ${t("farms.present")}`}
                    />
                    <span className="flex-1 font-medium">{worker.name}</span>
                    {worker.presentToday && (
                      <Badge variant="success">{t("farms.present")}</Badge>
                    )}
                  </label>
                ))}
              </CardContent>
            </Card>
          )}
        </>
      )}

      <WorkerFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleAdd}
      />
    </div>
  );
}
