"use client";

import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { toast } from "sonner";
import {
  regionFarmers,
  regionUnions,
  type FarmHealthStatus,
  type RegionFarmer,
} from "@/components/officer/officer-data";
import { OfficerPageHeader } from "@/components/officer/OfficerShared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDisplayDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

const HEALTH_VARIANT: Record<FarmHealthStatus, "success" | "warning" | "danger"> = {
  healthy: "success",
  at_risk: "warning",
  critical: "danger",
};

const HEALTH_KEY: Record<FarmHealthStatus, "officer.healthHealthy" | "officer.healthAtRisk" | "officer.healthCritical"> = {
  healthy: "officer.healthHealthy",
  at_risk: "officer.healthAtRisk",
  critical: "officer.healthCritical",
};

export function OfficerRegionPage() {
  const { t, lang } = useLanguage();
  const [farmers, setFarmers] = useState(regionFarmers);
  const [search, setSearch] = useState("");
  const [unionFilter, setUnionFilter] = useState("all");
  const [selected, setSelected] = useState<RegionFarmer | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [newName, setNewName] = useState("");

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return farmers.filter((f) => {
      const name = lang === "bn" ? f.farmerNameBn : f.farmerNameEn;
      const village = lang === "bn" ? f.villageBn : f.villageEn;
      const matchSearch =
        !q ||
        name.toLowerCase().includes(q) ||
        village.toLowerCase().includes(q) ||
        (lang === "bn" ? f.farmNameBn : f.farmNameEn).toLowerCase().includes(q);
      const matchUnion =
        unionFilter === "all" ||
        f.unionEn.toLowerCase().includes(unionFilter);
      return matchSearch && matchUnion;
    });
  }, [farmers, search, unionFilter, lang]);

  function handleAddFarmer() {
    if (!newName.trim()) return;
    toast.success(t("officer.farmerAdded"));
    setAddOpen(false);
    setNewName("");
  }

  return (
    <div className="space-y-4">
      <OfficerPageHeader
        title={t("officer.navRegion")}
        description={t("officer.regionDesc")}
        action={
          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild>
              <Button className="bg-krishi-soil hover:bg-krishi-soil/90">
                <Plus className="h-4 w-4" />
                {t("officer.addFarmer")}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("officer.addFarmer")}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="space-y-2">
                  <Label>{t("contactPage.nameLabel")}</Label>
                  <Input value={newName} onChange={(e) => setNewName(e.target.value)} />
                </div>
                <Button className="w-full bg-krishi-soil" onClick={handleAddFarmer}>
                  {t("common.save")}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40" />
          <Input
            className="pl-9"
            placeholder={t("officer.searchFarmers")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={unionFilter} onValueChange={setUnionFilter}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {regionUnions.map((u) => (
              <SelectItem key={u.value} value={u.value}>
                {lang === "bn" ? u.bn : u.en}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="overflow-hidden rounded-xl border border-krishi-mist dark:border-krishi-dark-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("officer.colFarmer")}</TableHead>
              <TableHead className="hidden sm:table-cell">{t("officer.colFarm")}</TableHead>
              <TableHead className="hidden md:table-cell">{t("officer.colLocation")}</TableHead>
              <TableHead className="hidden lg:table-cell">{t("officer.colCrop")}</TableHead>
              <TableHead className="hidden md:table-cell">{t("officer.colLastReport")}</TableHead>
              <TableHead>{t("officer.colHealth")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((farmer) => (
              <TableRow
                key={farmer.id}
                className="cursor-pointer"
                onClick={() => setSelected(farmer)}
              >
                <TableCell className="font-medium">
                  {lang === "bn" ? farmer.farmerNameBn : farmer.farmerNameEn}
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  {lang === "bn" ? farmer.farmNameBn : farmer.farmNameEn}
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {lang === "bn" ? farmer.villageBn : farmer.villageEn}
                </TableCell>
                <TableCell className="hidden lg:table-cell">
                  {lang === "bn" ? farmer.currentCropBn : farmer.currentCropEn}
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {farmer.lastReportDate
                    ? formatDisplayDate(new Date(farmer.lastReportDate), lang)
                    : "—"}
                </TableCell>
                <TableCell>
                  <Badge variant={HEALTH_VARIANT[farmer.healthStatus]}>
                    {t(HEALTH_KEY[farmer.healthStatus])}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {lang === "bn" ? selected.farmerNameBn : selected.farmerNameEn}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-3 text-sm">
                <p>
                  <span className="text-krishi-ink/50">{t("officer.colFarm")}: </span>
                  {lang === "bn" ? selected.farmNameBn : selected.farmNameEn}
                </p>
                <p>
                  <span className="text-krishi-ink/50">{t("officer.colLocation")}: </span>
                  {lang === "bn" ? `${selected.villageBn}, ${selected.unionBn}` : `${selected.villageEn}, ${selected.unionEn}`}
                </p>
                <p>
                  <span className="text-krishi-ink/50">{t("officer.colCrop")}: </span>
                  {lang === "bn" ? selected.currentCropBn : selected.currentCropEn}
                </p>
                <p>
                  <span className="text-krishi-ink/50">{t("officer.diseaseHistory")}: </span>
                  {selected.diseaseHistoryCount} {t("officer.reports")}
                </p>
                <Badge variant={HEALTH_VARIANT[selected.healthStatus]}>
                  {t(HEALTH_KEY[selected.healthStatus])}
                </Badge>
                <p className="text-xs text-krishi-ink/50">{t("officer.readOnlyProfile")}</p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
