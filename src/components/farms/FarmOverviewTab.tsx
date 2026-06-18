"use client";

import { useState } from "react";
import Link from "next/link";
import { Pencil, MapPin, Sprout, CloudRain, Microscope } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FarmFormDialog } from "@/components/farms/FarmFormDialog";
import { EmptyTabState } from "@/components/farms/EmptyTabState";
import { useLanguage } from "@/hooks/useLanguage";
import { useFarms } from "@/context/FarmsContext";
import type { Farm } from "@/components/farms/farms-data";
import {
  formatLandSize,
  SOIL_TYPE_KEYS,
} from "@/components/farms/farm-utils";
import { formatPercent, formatShortDate } from "@/lib/format-date";
import type { FarmFormValues } from "@/lib/farm-schemas";
import { cn } from "@/lib/utils";

interface FarmOverviewTabProps {
  farm: Farm;
}

export function FarmOverviewTab({ farm }: FarmOverviewTabProps) {
  const { lang, t } = useLanguage();
  const { updateFarm } = useFarms();
  const [editOpen, setEditOpen] = useState(false);

  const cropName = lang === "bn" ? farm.currentCropBn : farm.currentCropEn;

  const handleEdit = (values: FarmFormValues) => {
    updateFarm(farm.id, (f) => ({
      ...f,
      ...values,
    }));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-start justify-between space-y-0">
          <CardTitle className="text-base md:text-lg">{t("farms.farmInfo")}</CardTitle>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setEditOpen(true)}
          >
            <Pencil className="h-4 w-4" />
            {t("farms.editFarm")}
          </Button>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <InfoRow label={t("farms.farmName")} value={farm.name} />
          <InfoRow
            label={t("farms.location")}
            value={farm.location}
            icon={MapPin}
          />
          <InfoRow
            label={t("farms.landSize")}
            value={formatLandSize(farm.landSize, farm.landUnit, lang, t)}
          />
          <InfoRow
            label={t("farms.soilType")}
            value={t(SOIL_TYPE_KEYS[farm.soilType])}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base md:text-lg">
            <Sprout className="h-5 w-5 text-krishi-leaf" />
            {t("farms.currentCrop")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Badge variant="success" className="text-sm px-3 py-1">
            {cropName}
          </Badge>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="flex items-center gap-2 text-base">
              <Microscope className="h-4 w-4 text-krishi-leaf" />
              {t("farms.recentDiseaseReports")}
            </CardTitle>
            <Link
              href="/disease-detection"
              className="text-sm text-krishi-leaf hover:underline"
            >
              {t("dashboard.viewAll")}
            </Link>
          </CardHeader>
          <CardContent>
            {farm.diseaseReports.length === 0 ? (
              <EmptyTabState title={t("farms.noDiseaseReports")} />
            ) : (
              <ul className="space-y-3">
                {farm.diseaseReports.slice(0, 5).map((report) => (
                  <li
                    key={report.id}
                    className="flex items-center justify-between rounded-lg border border-krishi-mist p-3 dark:border-krishi-dark-border"
                  >
                    <div>
                      <p className="font-medium">
                        {lang === "bn" ? report.diseaseBn : report.diseaseEn}
                      </p>
                      <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {formatShortDate(report.date, lang)}
                      </p>
                    </div>
                    <span className="font-mono text-sm text-krishi-leaf">
                      {formatPercent(report.confidence, lang)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="flex items-center gap-2 text-base">
              <CloudRain className="h-4 w-4 text-krishi-sun" />
              {t("farms.recentWeatherAlerts")}
            </CardTitle>
            <Link href="/weather" className="text-sm text-krishi-leaf hover:underline">
              {t("dashboard.viewAll")}
            </Link>
          </CardHeader>
          <CardContent>
            {farm.weatherAlerts.length === 0 ? (
              <EmptyTabState title={t("farms.noWeatherAlerts")} />
            ) : (
              <ul className="space-y-3">
                {farm.weatherAlerts.map((alert) => (
                  <li
                    key={alert.id}
                    className={cn(
                      "rounded-lg border p-3 text-sm",
                      alert.severity === "warning"
                        ? "border-krishi-danger/30 bg-krishi-danger/10"
                        : "border-krishi-sun/40 bg-krishi-sun/15"
                    )}
                  >
                    {lang === "bn" ? alert.messageBn : alert.messageEn}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <FarmFormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        onSubmit={handleEdit}
        initialValues={farm}
        mode="edit"
      />
    </div>
  );
}

function InfoRow({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div>
      <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">{label}</p>
      <p className="mt-0.5 flex items-center gap-1.5 font-medium">
        {Icon && <Icon className="h-3.5 w-3.5 shrink-0 text-krishi-leaf" aria-hidden />}
        {value}
      </p>
    </div>
  );
}
