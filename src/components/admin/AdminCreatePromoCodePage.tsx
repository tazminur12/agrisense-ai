"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/components/admin/AdminShared";
import { createAdminPromoCode } from "@/components/admin/admin-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useLanguage } from "@/hooks/useLanguage";

export function AdminCreatePromoCodePage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [code, setCode] = useState("");
  const [labelBn, setLabelBn] = useState("");
  const [labelEn, setLabelEn] = useState("");
  const [discount, setDiscount] = useState("20");
  const [maxUses, setMaxUses] = useState("100");
  const [expiresAt, setExpiresAt] = useState("");
  const [active, setActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedCode = code.trim().toUpperCase();
    if (!trimmedCode || !labelBn.trim() || !labelEn.trim() || !expiresAt) {
      toast.error(t("admin.promoFormError"));
      return;
    }
    const discountNum = Number(discount);
    const maxUsesNum = Number(maxUses);
    if (discountNum <= 0 || discountNum > 100 || maxUsesNum <= 0) {
      toast.error(t("admin.promoFormInvalid"));
      return;
    }

    setSubmitting(true);
    const created = createAdminPromoCode({
      code: trimmedCode,
      labelBn: labelBn.trim(),
      labelEn: labelEn.trim(),
      discount: discountNum,
      maxUses: maxUsesNum,
      expiresAt: new Date(expiresAt).toISOString(),
      active,
    });
    toast.success(t("admin.promoCreated"));
    router.push(`/admin/promo-codes/${created.id}`);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="gap-2 text-krishi-ink/70 hover:text-krishi-canopy dark:text-krishi-dark-text/70"
      >
        <Link href="/admin/promo-codes">
          <ArrowLeft className="h-4 w-4" />
          {t("admin.promoDetailBack")}
        </Link>
      </Button>

      <AdminPageHeader
        title={t("admin.promoCreate")}
        description={t("admin.promoCreateDesc")}
      />

      <Card className="rounded-2xl border-krishi-mist shadow-sm">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Field label={t("admin.promoCodeLabel")} htmlFor="code">
              <Input
                id="code"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="KRISHI2026"
                className="font-mono uppercase"
                required
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t("admin.promoLabelBn")} htmlFor="labelBn">
                <Input
                  id="labelBn"
                  value={labelBn}
                  onChange={(e) => setLabelBn(e.target.value)}
                  required
                />
              </Field>
              <Field label={t("admin.promoLabelEn")} htmlFor="labelEn">
                <Input
                  id="labelEn"
                  value={labelEn}
                  onChange={(e) => setLabelEn(e.target.value)}
                  required
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t("admin.promoDiscount")} htmlFor="discount">
                <Input
                  id="discount"
                  type="number"
                  min={1}
                  max={100}
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                  required
                />
              </Field>
              <Field label={t("admin.promoMaxUses")} htmlFor="maxUses">
                <Input
                  id="maxUses"
                  type="number"
                  min={1}
                  value={maxUses}
                  onChange={(e) => setMaxUses(e.target.value)}
                  required
                />
              </Field>
            </div>

            <Field label={t("admin.promoExpires")} htmlFor="expiresAt">
              <Input
                id="expiresAt"
                type="date"
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
                required
              />
            </Field>

            <div className="flex items-center justify-between rounded-xl border border-krishi-mist bg-krishi-rice/30 px-4 py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/30">
              <div>
                <p className="text-sm font-medium">{t("admin.promoActiveOnCreate")}</p>
                <p className="text-xs text-krishi-ink/50">{t("admin.promoActiveOnCreateHint")}</p>
              </div>
              <Switch checked={active} onCheckedChange={setActive} />
            </div>

            <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
              <Button type="button" variant="outline" asChild>
                <Link href="/admin/promo-codes">{t("common.cancel")}</Link>
              </Button>
              <Button type="submit" disabled={submitting} className="bg-krishi-canopy">
                {t("admin.promoCreateSubmit")}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}
