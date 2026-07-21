"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Banknote,
  CheckCircle2,
  MapPin,
  Package,
  Phone,
  Truck,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyTabState } from "@/components/farms/EmptyTabState";
import {
  DELIVERY_METHOD_KEYS,
  DELIVERY_METHODS,
  DELIVERY_STATUS_KEYS,
  DELIVERY_STATUSES,
  PAYMENT_METHOD_KEYS,
  PAYMENT_METHODS,
  PAYMENT_STATUS_KEYS,
  PAYMENT_STATUSES,
} from "@/components/orders/orders-utils";
import {
  fetchOrdersFromApi,
  updateOrderOnApi,
} from "@/lib/orders/client";
import type {
  DeliveryMethod,
  DeliveryStatus,
  MarketplaceOrder,
  PaymentMethod,
  PaymentStatus,
} from "@/lib/orders/serialize";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { isSupabaseConfigured } from "@/lib/platform-demo";
import { useLanguage } from "@/hooks/useLanguage";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const mockOrders: MarketplaceOrder[] = [
  {
    id: "ord-demo-1",
    sellerId: "seller-me",
    listingId: "prod-3",
    buyerName: "সালমা আক্তার",
    buyerPhone: "01611223344",
    buyerEmail: "salma@example.com",
    productNameBn: "মিষ্টি আম (হিমসাগর)",
    productNameEn: "Himsagar Mangoes",
    quantity: 20,
    unitBn: "কেজি",
    unitEn: "kg",
    pricePerUnit: 120,
    totalAmount: 2400,
    paymentMethod: "bkash",
    paymentStatus: "pending",
    paymentTxnId: "BKash-88291",
    deliveryStatus: "preparing",
    deliveryMethod: "dropoff",
    deliveryAddress: "কাওরান বাজার, ঢাকা",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    listingImage:
      "https://images.unsplash.com/photo-1605027990121-cdf9d25837f0?w=600&h=400&fit=crop",
  },
  {
    id: "ord-demo-2",
    sellerId: "seller-me",
    listingId: "prod-1",
    buyerName: "নাজমুল হাসান",
    buyerPhone: "01855667788",
    productNameBn: "তাজা বোরো ধান",
    productNameEn: "Fresh Boro Rice",
    quantity: 100,
    unitBn: "কেজি",
    unitEn: "kg",
    pricePerUnit: 48,
    totalAmount: 4800,
    paymentMethod: "cod",
    paymentStatus: "unpaid",
    deliveryStatus: "out_for_delivery",
    deliveryMethod: "dropoff",
    deliveryAddress: "সাভার, ঢাকা",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date().toISOString(),
    listingImage:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=400&fit=crop",
  },
  {
    id: "ord-demo-3",
    sellerId: "seller-me",
    listingId: "prod-1",
    buyerName: "করিম হোসেন",
    buyerPhone: "01799887766",
    productNameBn: "তাজা বোরো ধান",
    productNameEn: "Fresh Boro Rice",
    quantity: 50,
    unitBn: "কেজি",
    unitEn: "kg",
    pricePerUnit: 48,
    totalAmount: 2400,
    paymentMethod: "nagad",
    paymentStatus: "paid",
    paymentTxnId: "NGD-44102",
    paidAt: new Date(Date.now() - 86400000).toISOString(),
    deliveryStatus: "delivered",
    deliveryMethod: "pickup",
    deliveredAt: new Date(Date.now() - 86400000).toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date().toISOString(),
    listingImage:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=400&fit=crop",
  },
];

type FilterTab = "all" | "to_deliver" | "to_collect" | "completed";

export function DeliveryPaymentPage() {
  const { lang, t } = useLanguage();
  const usingApi = isSupabaseConfigured();
  const [orders, setOrders] = useState<MarketplaceOrder[]>(
    usingApi ? [] : mockOrders
  );
  const [loading, setLoading] = useState(usingApi);
  const [filter, setFilter] = useState<FilterTab>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!usingApi) return;
      setLoading(true);
      try {
        const data = await fetchOrdersFromApi();
        if (!cancelled) setOrders(data);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [usingApi]);

  const selected = orders.find((o) => o.id === selectedId) ?? null;

  const stats = useMemo(() => {
    const unpaid = orders.filter(
      (o) => o.paymentStatus === "unpaid" || o.paymentStatus === "pending"
    );
    const toDeliver = orders.filter(
      (o) =>
        o.deliveryStatus !== "delivered" && o.deliveryStatus !== "cancelled"
    );
    const paidTotal = orders
      .filter((o) => o.paymentStatus === "paid")
      .reduce((s, o) => s + o.totalAmount, 0);
    return {
      unpaidCount: unpaid.length,
      toDeliverCount: toDeliver.length,
      paidTotal,
      orderCount: orders.length,
    };
  }, [orders]);

  const filtered = useMemo(() => {
    switch (filter) {
      case "to_deliver":
        return orders.filter(
          (o) =>
            o.deliveryStatus !== "delivered" && o.deliveryStatus !== "cancelled"
        );
      case "to_collect":
        return orders.filter(
          (o) => o.paymentStatus === "unpaid" || o.paymentStatus === "pending"
        );
      case "completed":
        return orders.filter(
          (o) =>
            o.deliveryStatus === "delivered" && o.paymentStatus === "paid"
        );
      default:
        return orders;
    }
  }, [orders, filter]);

  const applyUpdate = async (
    id: string,
    payload: Parameters<typeof updateOrderOnApi>[1]
  ) => {
    setSaving(true);
    try {
      if (usingApi) {
        const updated = await updateOrderOnApi(id, payload);
        if (!updated) {
          toast.error(t("auth.toastError"));
          return;
        }
        setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
        toast.success(t("orders.updated"));
        return;
      }

      setOrders((prev) =>
        prev.map((o) => {
          if (o.id !== id) return o;
          const next = { ...o, ...payload, updatedAt: new Date().toISOString() };
          if (payload.paymentStatus === "paid" && o.paymentStatus !== "paid") {
            next.paidAt = new Date().toISOString();
          }
          if (
            payload.deliveryStatus === "delivered" &&
            o.deliveryStatus !== "delivered"
          ) {
            next.deliveredAt = new Date().toISOString();
          }
          return next as MarketplaceOrder;
        })
      );
      toast.success(t("orders.updated"));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <div className="grid gap-3 sm:grid-cols-3">
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
        </div>
        <Skeleton className="h-72 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section
        className={cn(
          "relative overflow-hidden rounded-2xl border border-krishi-mist/80",
          "bg-gradient-to-br from-krishi-canopy via-[#245f4d] to-[#3a2a1a]",
          "px-5 py-6 text-white sm:px-7 sm:py-8"
        )}
      >
        <div
          className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-krishi-sun/30 blur-3xl"
          aria-hidden
        />
        <div className="relative space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-krishi-sprout/90">
            {t("orders.badge")}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
            {t("orders.title")}
          </h1>
          <p className="max-w-2xl text-sm text-white/75 sm:text-base">
            {t("orders.desc")}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Button
              asChild
              variant="secondary"
              className="min-h-[44px] border-0 bg-white/15 text-white hover:bg-white/25"
            >
              <Link href="/marketplace/manage">{t("orders.goManage")}</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <StatCard
          icon={<Truck className="h-5 w-5" />}
          label={t("orders.statToDeliver")}
          value={formatNumber(stats.toDeliverCount, lang)}
          hint={t("orders.statToDeliverHint")}
          accent={stats.toDeliverCount > 0}
        />
        <StatCard
          icon={<Wallet className="h-5 w-5" />}
          label={t("orders.statToCollect")}
          value={formatNumber(stats.unpaidCount, lang)}
          hint={t("orders.statToCollectHint")}
        />
        <StatCard
          icon={<Banknote className="h-5 w-5" />}
          label={t("orders.statCollected")}
          value={`৳${formatNumber(Math.round(stats.paidTotal), lang)}`}
          hint={t("orders.statCollectedHint")}
        />
      </section>

      <Tabs
        value={filter}
        onValueChange={(v) => setFilter(v as FilterTab)}
        className="space-y-4"
      >
        <TabsList className="h-auto w-full flex-wrap justify-start gap-1 rounded-2xl border border-krishi-mist bg-white/80 p-1.5 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80">
          {(
            [
              ["all", "orders.filterAll"],
              ["to_deliver", "orders.filterDeliver"],
              ["to_collect", "orders.filterCollect"],
              ["completed", "orders.filterDone"],
            ] as const
          ).map(([value, key]) => (
            <TabsTrigger
              key={value}
              value={value}
              className="min-h-[44px] rounded-xl data-[state=active]:bg-krishi-canopy data-[state=active]:text-white dark:data-[state=active]:bg-krishi-leaf dark:data-[state=active]:text-krishi-dark-bg"
            >
              {t(key)}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={filter} className="mt-0 outline-none">
          {filtered.length === 0 ? (
            <EmptyTabState
              title={t("orders.emptyTitle")}
              description={t("orders.emptyDesc")}
            />
          ) : (
            <div className="space-y-3">
              {filtered.map((order) => {
                const name =
                  lang === "bn" ? order.productNameBn : order.productNameEn;
                return (
                  <article
                    key={order.id}
                    className={cn(
                      "overflow-hidden rounded-2xl border border-krishi-mist bg-white",
                      "shadow-[0_1px_0_rgba(28,38,32,0.04)] transition-colors",
                      "hover:border-krishi-leaf/35 dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
                    )}
                  >
                    <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
                      <div className="relative h-20 w-full shrink-0 overflow-hidden rounded-xl bg-krishi-mist/40 sm:h-20 sm:w-24 dark:bg-krishi-dark-border/40">
                        {order.listingImage ? (
                          <Image
                            src={order.listingImage}
                            alt={name}
                            fill
                            className="object-cover"
                            sizes="96px"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <Package className="h-6 w-6 text-krishi-leaf/50" />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="truncate text-base font-semibold text-krishi-ink dark:text-krishi-dark-text">
                            {name}
                          </h3>
                          <Badge
                            variant={
                              order.paymentStatus === "paid"
                                ? "success"
                                : order.paymentStatus === "failed"
                                  ? "danger"
                                  : "warning"
                            }
                          >
                            {t(PAYMENT_STATUS_KEYS[order.paymentStatus])}
                          </Badge>
                          <Badge
                            variant={
                              order.deliveryStatus === "delivered"
                                ? "success"
                                : order.deliveryStatus === "cancelled"
                                  ? "danger"
                                  : "secondary"
                            }
                          >
                            {t(DELIVERY_STATUS_KEYS[order.deliveryStatus])}
                          </Badge>
                        </div>
                        <p className="text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                          {order.buyerName}
                          {" · "}
                          {formatNumber(order.quantity, lang)}{" "}
                          {lang === "bn" ? order.unitBn : order.unitEn}
                          {" · "}
                          {formatShortDate(order.createdAt, lang)}
                        </p>
                        <p className="font-mono text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
                          ৳{formatNumber(Math.round(order.totalAmount), lang)}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 sm:flex-col sm:items-stretch">
                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                          className="min-h-[44px]"
                        >
                          <a href={`tel:${order.buyerPhone}`}>
                            <Phone className="h-4 w-4" />
                            {t("orders.callBuyer")}
                          </a>
                        </Button>
                        <Button
                          size="sm"
                          className="min-h-[44px]"
                          onClick={() => setSelectedId(order.id)}
                        >
                          {t("orders.manage")}
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>

      <OrderDetailSheet
        order={selected}
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
        saving={saving}
        onSave={applyUpdate}
      />
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
  accent,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  hint: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        accent && "ring-1 ring-krishi-sun/45"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {label}
          </p>
          <p className="font-mono text-2xl font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {value}
          </p>
          <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {hint}
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
          {icon}
        </div>
      </div>
    </div>
  );
}

function OrderDetailSheet({
  order,
  open,
  onOpenChange,
  saving,
  onSave,
}: {
  order: MarketplaceOrder | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  saving: boolean;
  onSave: (
    id: string,
    payload: Parameters<typeof updateOrderOnApi>[1]
  ) => Promise<void>;
}) {
  const { lang, t } = useLanguage();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>("unpaid");
  const [paymentTxnId, setPaymentTxnId] = useState("");
  const [paymentNote, setPaymentNote] = useState("");
  const [deliveryStatus, setDeliveryStatus] =
    useState<DeliveryStatus>("preparing");
  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("dropoff");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliveryNote, setDeliveryNote] = useState("");

  useEffect(() => {
    if (!order) return;
    setPaymentMethod(order.paymentMethod);
    setPaymentStatus(order.paymentStatus);
    setPaymentTxnId(order.paymentTxnId ?? "");
    setPaymentNote(order.paymentNote ?? "");
    setDeliveryStatus(order.deliveryStatus);
    setDeliveryMethod(order.deliveryMethod);
    setDeliveryAddress(order.deliveryAddress ?? "");
    setDeliveryNote(order.deliveryNote ?? "");
  }, [order]);

  if (!order) return null;

  const productName =
    lang === "bn" ? order.productNameBn : order.productNameEn;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>{t("orders.manageTitle")}</SheetTitle>
        </SheetHeader>

        <div className="mt-5 space-y-6">
          <div className="rounded-2xl border border-krishi-mist bg-krishi-rice/60 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
            <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
              {productName}
            </p>
            <p className="mt-1 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
              {order.buyerName} · {order.buyerPhone}
            </p>
            <p className="mt-2 font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
              ৳{formatNumber(Math.round(order.totalAmount), lang)}
            </p>
            {(order.locationBn || order.locationEn) && (
              <p className="mt-2 flex items-center gap-1.5 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                <MapPin className="h-4 w-4" />
                {lang === "bn" ? order.locationBn : order.locationEn}
              </p>
            )}
          </div>

          <section className="space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-krishi-ink/70 dark:text-krishi-dark-text/70">
              <Wallet className="h-4 w-4 text-krishi-leaf" />
              {t("orders.paymentSection")}
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>{t("orders.paymentMethod")}</Label>
                <Select
                  value={paymentMethod}
                  onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
                  disabled={saving}
                >
                  <SelectTrigger className="h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PAYMENT_METHODS.map((m) => (
                      <SelectItem key={m} value={m}>
                        {t(PAYMENT_METHOD_KEYS[m])}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t("orders.paymentStatus")}</Label>
                <Select
                  value={paymentStatus}
                  onValueChange={(v) => setPaymentStatus(v as PaymentStatus)}
                  disabled={saving}
                >
                  <SelectTrigger className="h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PAYMENT_STATUSES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {t(PAYMENT_STATUS_KEYS[s])}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>{t("orders.txnId")}</Label>
              <Input
                className="h-11 font-mono"
                value={paymentTxnId}
                onChange={(e) => setPaymentTxnId(e.target.value)}
                placeholder={t("orders.txnPlaceholder")}
                disabled={saving}
              />
            </div>
            <div className="space-y-2">
              <Label>{t("orders.paymentNote")}</Label>
              <Textarea
                rows={2}
                value={paymentNote}
                onChange={(e) => setPaymentNote(e.target.value)}
                disabled={saving}
              />
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-krishi-ink/70 dark:text-krishi-dark-text/70">
              <Truck className="h-4 w-4 text-krishi-leaf" />
              {t("orders.deliverySection")}
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>{t("orders.deliveryMethod")}</Label>
                <Select
                  value={deliveryMethod}
                  onValueChange={(v) => setDeliveryMethod(v as DeliveryMethod)}
                  disabled={saving}
                >
                  <SelectTrigger className="h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DELIVERY_METHODS.map((m) => (
                      <SelectItem key={m} value={m}>
                        {t(DELIVERY_METHOD_KEYS[m])}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t("orders.deliveryStatus")}</Label>
                <Select
                  value={deliveryStatus}
                  onValueChange={(v) => setDeliveryStatus(v as DeliveryStatus)}
                  disabled={saving}
                >
                  <SelectTrigger className="h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DELIVERY_STATUSES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {t(DELIVERY_STATUS_KEYS[s])}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>{t("orders.deliveryAddress")}</Label>
              <Input
                className="h-11"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                disabled={saving}
              />
            </div>
            <div className="space-y-2">
              <Label>{t("orders.deliveryNote")}</Label>
              <Textarea
                rows={2}
                value={deliveryNote}
                onChange={(e) => setDeliveryNote(e.target.value)}
                disabled={saving}
              />
            </div>
          </section>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              className="min-h-[48px] flex-1"
              disabled={saving}
              onClick={() =>
                void onSave(order.id, {
                  paymentMethod,
                  paymentStatus,
                  paymentTxnId: paymentTxnId || null,
                  paymentNote: paymentNote || null,
                  deliveryStatus,
                  deliveryMethod,
                  deliveryAddress: deliveryAddress || null,
                  deliveryNote: deliveryNote || null,
                })
              }
            >
              <CheckCircle2 className="h-4 w-4" />
              {t("orders.saveChanges")}
            </Button>
            <Button
              variant="secondary"
              className="min-h-[48px]"
              disabled={saving}
              onClick={() =>
                void onSave(order.id, {
                  paymentStatus: "paid",
                  deliveryStatus: "delivered",
                })
              }
            >
              {t("orders.markComplete")}
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
