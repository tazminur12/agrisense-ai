"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/components/admin/AdminShared";
import { createMarketPrice, type ContentPriceTrend } from "@/components/admin/admin-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/hooks/useLanguage";

export function AdminCreateMarketPricePage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [cropBn, setCropBn] = useState("");
  const [cropEn, setCropEn] = useState("");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("kg");
  const [marketBn, setMarketBn] = useState("");
  const [marketEn, setMarketEn] = useState("");
  const [trend, setTrend] = useState<ContentPriceTrend>("stable");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cropBn.trim() || !cropEn.trim() || !price || !marketBn.trim() || !marketEn.trim()) {
      toast.error(t("admin.marketPriceFormError"));
      return;
    }
    const created = createMarketPrice({
      cropBn: cropBn.trim(),
      cropEn: cropEn.trim(),
      price: Number(price),
      unit: unit.trim(),
      marketBn: marketBn.trim(),
      marketEn: marketEn.trim(),
      sourceBn: "অ্যাডমিন",
      sourceEn: "Admin",
      trend,
    });
    toast.success(t("admin.marketPriceCreated"));
    router.push(`/admin/market-prices/${created.id}`);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Button asChild variant="ghost" size="sm" className="gap-2">
        <Link href="/admin/market-prices">
          <ArrowLeft className="h-4 w-4" />
          {t("admin.marketPriceDetailBack")}
        </Link>
      </Button>
      <AdminPageHeader title={t("admin.marketPriceCreate")} description={t("admin.marketPriceCreateDesc")} />
      <Card className="rounded-2xl border-krishi-mist shadow-sm">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t("admin.colCrop") + " (BN)"} htmlFor="cropBn">
                <Input id="cropBn" value={cropBn} onChange={(e) => setCropBn(e.target.value)} required />
              </Field>
              <Field label={t("admin.colCrop") + " (EN)"} htmlFor="cropEn">
                <Input id="cropEn" value={cropEn} onChange={(e) => setCropEn(e.target.value)} required />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t("admin.colPrice")} htmlFor="price">
                <Input id="price" type="number" min={1} value={price} onChange={(e) => setPrice(e.target.value)} className="font-mono" required />
              </Field>
              <Field label={t("admin.colUnit")} htmlFor="unit">
                <Input id="unit" value={unit} onChange={(e) => setUnit(e.target.value)} required />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t("admin.marketPriceMarketBn")} htmlFor="marketBn">
                <Input id="marketBn" value={marketBn} onChange={(e) => setMarketBn(e.target.value)} required />
              </Field>
              <Field label={t("admin.marketPriceMarketEn")} htmlFor="marketEn">
                <Input id="marketEn" value={marketEn} onChange={(e) => setMarketEn(e.target.value)} required />
              </Field>
            </div>
            <Field label={t("admin.marketPriceTrend")} htmlFor="trend">
              <Select value={trend} onValueChange={(v) => setTrend(v as ContentPriceTrend)}>
                <SelectTrigger id="trend"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="up">{t("admin.contentTrendUp")}</SelectItem>
                  <SelectItem value="down">{t("admin.contentTrendDown")}</SelectItem>
                  <SelectItem value="stable">{t("admin.contentTrendStable")}</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" asChild>
                <Link href="/admin/market-prices">{t("common.cancel")}</Link>
              </Button>
              <Button type="submit" className="bg-krishi-canopy">{t("admin.marketPriceCreateSubmit")}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
