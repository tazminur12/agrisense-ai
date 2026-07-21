"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  Minus,
  Save,
  Trash2,
  Wheat,
} from "lucide-react";
import { toast } from "sonner";
import {
  deleteMarketPrice,
  getMarketPriceById,
  patchMarketPrice,
  type AdminMarketPrice,
} from "@/components/admin/admin-data";
import {
  PRICE_TREND_LABEL,
  formatPriceDisplay,
} from "@/components/admin/admin-market-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatLogTimestamp, formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

export function AdminMarketPriceDetailPage({ priceId }: { priceId: string }) {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const [price, setPrice] = useState<AdminMarketPrice | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    setPrice(getMarketPriceById(priceId) ?? null);
    setLoaded(true);
  }, [priceId]);

  if (!loaded) return <div className="h-48 animate-pulse rounded-2xl bg-krishi-mist" />;

  if (!price) {
    return (
      <div className="py-20 text-center">
        <p>{t("admin.contentNotFound")}</p>
        <Button asChild variant="outline" className="mt-4">
          <Link href="/admin/market-prices">{t("admin.marketPriceDetailBack")}</Link>
        </Button>
      </div>
    );
  }

  const crop = lang === "bn" ? price.cropBn : price.cropEn;
  const market = lang === "bn" ? price.marketBn : price.marketEn;
  const source = lang === "bn" ? price.sourceBn : price.sourceEn;
  const TrendIcon =
    price.trend === "up" ? ArrowUpRight : price.trend === "down" ? ArrowDownRight : Minus;

  const save = () => {
    patchMarketPrice(price.id, { ...price, updatedAt: new Date().toISOString() });
    toast.success(t("admin.pricesSaved"));
  };

  const remove = () => {
    deleteMarketPrice(price.id);
    toast.success(t("admin.contentDeleted"));
    router.push("/admin/market-prices");
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex justify-between gap-3">
        <Button asChild variant="ghost" size="sm" className="gap-2">
          <Link href="/admin/market-prices">
            <ArrowLeft className="h-4 w-4" />
            {t("admin.marketPriceDetailBack")}
          </Link>
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2 text-krishi-danger" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="h-4 w-4" />
            {t("admin.delete")}
          </Button>
          <Button size="sm" className="gap-2 bg-krishi-canopy" onClick={save}>
            <Save className="h-4 w-4" />
            {t("common.save")}
          </Button>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-krishi-mist bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div className="border-b border-krishi-mist bg-krishi-rice/40 px-5 py-3 dark:border-krishi-dark-border">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-krishi-soil">
            <Wheat className="h-3.5 w-3.5" />
            {t("admin.contentPriceDetailTitle")}
          </div>
        </div>
        <div className="p-6">
          <h1 className="text-2xl font-semibold">{crop}</h1>
          <p className="mt-1 text-sm text-krishi-ink/55">{market}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant={price.trend === "up" ? "success" : price.trend === "down" ? "danger" : "secondary"} className="gap-1">
              <TrendIcon className="h-3 w-3" />
              {formatNumber(Math.abs(price.changePct), lang)}% · {t(PRICE_TREND_LABEL[price.trend])}
            </Badge>
            <Badge variant="outline">{source}</Badge>
          </div>
          <p className="mt-4 font-mono text-3xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {formatPriceDisplay(price.price, price.unit, lang)}
          </p>
        </div>
      </section>

      <Card className="rounded-2xl border-krishi-mist shadow-sm">
        <CardContent className="grid gap-4 p-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="price">{t("admin.colPrice")}</Label>
            <Input id="price" type="number" className="font-mono" value={price.price} onChange={(e) => setPrice({ ...price, price: Number(e.target.value) })} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="unit">{t("admin.colUnit")}</Label>
            <Input id="unit" value={price.unit} onChange={(e) => setPrice({ ...price, unit: e.target.value })} />
          </div>
          <p className="sm:col-span-2 text-xs text-krishi-ink/45">
            {t("admin.colUpdated")}: {formatLogTimestamp(price.updatedAt, lang)}
          </p>
        </CardContent>
      </Card>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("admin.confirmDeleteContent")}</DialogTitle></DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>{t("common.cancel")}</Button>
            <Button className="bg-krishi-danger" onClick={remove}>{t("admin.delete")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
