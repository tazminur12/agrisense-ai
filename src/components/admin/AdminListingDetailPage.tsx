"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Ban,
  Check,
  Eye,
  Flag,
  Leaf,
  MapPin,
  MessageCircle,
  Package,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  getAdminListingById,
  getModerationLogForListing,
  patchAdminListing,
  type AdminListing,
  type AdminListingModerationLog,
} from "@/components/admin/admin-data";
import {
  formatListingPrice,
  FLAG_KEYS,
  MODERATION_ACTION_KEYS,
  STATUS_KEYS,
  STATUS_VARIANT,
} from "@/components/admin/admin-marketplace-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  formatLogTimestamp,
  formatNumber,
} from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { TranslationKey } from "@/lib/translations";

interface AdminListingDetailPageProps {
  listingId: string;
}

export function AdminListingDetailPage({ listingId }: AdminListingDetailPageProps) {
  const { lang, t } = useLanguage();
  const [listing, setListing] = useState<AdminListing | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  useEffect(() => {
    setListing(getAdminListingById(listingId) ?? null);
    setLoaded(true);
  }, [listingId]);

  const moderationLog = useMemo(
    () => (listing ? getModerationLogForListing(listing.id) : []),
    [listing]
  );

  const updateListing = (patch: Partial<AdminListing>) => {
    if (!listing) return;
    patchAdminListing(listing.id, patch);
    setListing((prev) => (prev ? { ...prev, ...patch } : null));
  };

  const approve = () => {
    updateListing({ status: "approved", lastUpdatedAt: new Date().toISOString() });
    toast.success(t("admin.listingApproved"));
  };

  const confirmReject = () => {
    updateListing({ status: "rejected", lastUpdatedAt: new Date().toISOString() });
    setRejectOpen(false);
    setRejectReason("");
    toast.success(t("admin.listingRejected"));
  };

  const suspendSeller = () => {
    toast.success(t("admin.sellerSuspended"));
  };

  if (!loaded) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-krishi-mist dark:bg-krishi-dark-border" />
        <div className="aspect-[21/9] animate-pulse rounded-2xl bg-krishi-mist dark:bg-krishi-dark-border" />
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-krishi-mist bg-white py-20 text-center dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <ShoppingBag className="mb-3 h-10 w-10 text-krishi-ink/20 dark:text-krishi-dark-text/20" />
        <p className="text-lg font-medium">{t("admin.listingNotFound")}</p>
        <Button asChild variant="outline" className="mt-4 gap-2">
          <Link href="/admin/marketplace">
            <ArrowLeft className="h-4 w-4" />
            {t("admin.listingDetailBack")}
          </Link>
        </Button>
      </div>
    );
  }

  const name = lang === "bn" ? listing.productNameBn : listing.productNameEn;
  const description = lang === "bn" ? listing.descriptionBn : listing.descriptionEn;
  const category = lang === "bn" ? listing.categoryBn : listing.categoryEn;
  const location = lang === "bn" ? listing.locationBn : listing.locationEn;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="w-fit gap-2 text-krishi-ink/70 hover:text-krishi-canopy dark:text-krishi-dark-text/70 dark:hover:text-krishi-sprout"
        >
          <Link href="/admin/marketplace">
            <ArrowLeft className="h-4 w-4" />
            {t("admin.listingDetailBack")}
          </Link>
        </Button>

        {listing.status !== "approved" && listing.status !== "rejected" && (
          <div className="flex flex-wrap gap-2">
            <Button size="sm" className="gap-2 bg-krishi-leaf" onClick={approve}>
              <Check className="h-4 w-4" />
              {t("admin.approve")}
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="gap-2"
              onClick={() => setRejectOpen(true)}
            >
              <X className="h-4 w-4" />
              {t("admin.reject")}
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="gap-2 border-krishi-danger/40 text-krishi-danger"
              onClick={suspendSeller}
            >
              <Ban className="h-4 w-4" />
              {t("admin.suspendSeller")}
            </Button>
          </div>
        )}
      </div>

      <section className="relative overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div className="grid lg:grid-cols-5">
          <div className="relative aspect-[4/3] lg:col-span-2 lg:aspect-auto lg:min-h-[320px]">
            <Image
              src={listing.imageUrl}
              alt={name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-krishi-ink/10 lg:bg-gradient-to-t lg:from-krishi-ink/40 lg:via-transparent lg:to-transparent" />
            {listing.isOrganic && (
              <Badge className="absolute left-4 top-4 gap-1 bg-krishi-leaf/90 text-white">
                <Leaf className="h-3.5 w-3.5" />
                {t("admin.listingOrganic")}
              </Badge>
            )}
          </div>

          <div className="relative flex flex-col justify-center p-5 sm:p-8 lg:col-span-3">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-krishi-sun/10 blur-3xl"
              aria-hidden
            />
            <p className="text-xs font-semibold uppercase tracking-wider text-krishi-canopy dark:text-krishi-sprout">
              {t("admin.listingDetailTitle")}
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
              {name}
            </h1>
            <p className="mt-2 font-mono text-2xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
              {formatListingPrice(listing.price, listing.unit, lang)}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge variant={STATUS_VARIANT[listing.status]}>
                {t(STATUS_KEYS[listing.status])}
              </Badge>
              <Badge variant="secondary">{category}</Badge>
              {listing.reportCount > 0 && (
                <Badge variant="danger" className="gap-1">
                  <Flag className="h-3 w-3" />
                  {formatNumber(listing.reportCount, lang)} {t("admin.listingReports")}
                </Badge>
              )}
            </div>
            <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
              {description}
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
              <MapPin className="h-4 w-4 shrink-0" />
              {location}
              <span className="text-krishi-ink/25">·</span>
              {formatRelativeTime(listing.submittedAt, lang)}
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={Package}
          label={t("admin.listingQuantity")}
          value={`${formatNumber(listing.quantity, lang)} ${listing.unit}`}
        />
        <MetricCard
          icon={Eye}
          label={t("admin.listingViews")}
          value={formatNumber(listing.viewCount, lang)}
        />
        <MetricCard
          icon={MessageCircle}
          label={t("admin.listingInquiries")}
          value={formatNumber(listing.inquiryCount, lang)}
        />
        <MetricCard
          icon={User}
          label={t("admin.colOwner")}
          value={listing.sellerName}
          link={`/admin/users/${listing.sellerId}`}
        />
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="h-auto w-full justify-start gap-1 rounded-xl bg-krishi-mist/50 p-1 dark:bg-krishi-dark-border/50 sm:w-auto">
          <TabsTrigger value="overview" className="rounded-lg px-4">
            {t("admin.listingDetailOverview")}
          </TabsTrigger>
          <TabsTrigger value="reports" className="rounded-lg px-4">
            {t("admin.listingDetailReports")}
          </TabsTrigger>
          <TabsTrigger value="history" className="rounded-lg px-4">
            {t("admin.listingDetailHistory")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-0">
          <section className="rounded-2xl border border-krishi-mist bg-white p-5 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-6">
            <h2 className="text-sm font-semibold">{t("admin.listingProductInfo")}</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <InfoRow label={t("admin.listingDescription")} value={description} className="sm:col-span-2" />
              <InfoRow label={t("admin.colPrice")} value={formatListingPrice(listing.price, listing.unit, lang)} />
              <InfoRow
                label={t("admin.listingQuantity")}
                value={`${formatNumber(listing.quantity, lang)} ${listing.unit}`}
              />
              <InfoRow label={t("admin.listingCategory")} value={category} />
              <InfoRow label={t("admin.colLocation")} value={location} />
              <InfoRow
                label={t("admin.colOwner")}
                value={
                  <Link
                    href={`/admin/users/${listing.sellerId}`}
                    className="text-krishi-canopy hover:underline dark:text-krishi-sprout"
                  >
                    {listing.sellerName}
                  </Link>
                }
              />
              <InfoRow
                label={t("admin.listingSubmitted")}
                value={formatLogTimestamp(listing.submittedAt, lang)}
              />
              <InfoRow
                label={t("admin.listingLastUpdated")}
                value={formatRelativeTime(listing.lastUpdatedAt, lang)}
              />
            </dl>
          </section>
        </TabsContent>

        <TabsContent value="reports" className="mt-0">
          <section className="rounded-2xl border border-krishi-mist bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            {listing.flagReason || listing.reportCount > 0 ? (
              <div className="p-5 sm:p-6">
                <h2 className="text-sm font-semibold">{t("admin.listingReportDetails")}</h2>
                <div className="mt-4 space-y-4">
                  {listing.flagReason && (
                    <div className="rounded-xl border border-krishi-danger/30 bg-krishi-danger/5 p-4">
                      <p className="flex items-center gap-2 text-sm font-medium text-krishi-danger">
                        <Flag className="h-4 w-4" />
                        {t("admin.flagReason")}: {t(FLAG_KEYS[listing.flagReason])}
                      </p>
                    </div>
                  )}
                  <p className="text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
                    {formatNumber(listing.reportCount, lang)} {t("admin.listingReports")}{" "}
                    {t("admin.listingReportSummary")}
                  </p>
                </div>
              </div>
            ) : (
              <p className="p-8 text-center text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {t("admin.listingNoReports")}
              </p>
            )}
          </section>
        </TabsContent>

        <TabsContent value="history" className="mt-0">
          <ModerationHistory log={moderationLog} lang={lang} t={t} />
        </TabsContent>
      </Tabs>

      <Dialog open={rejectOpen} onOpenChange={setRejectOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("admin.rejectListing")}</DialogTitle>
          </DialogHeader>
          <Textarea
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder={t("admin.rejectReason")}
            className="min-h-[100px] bg-white dark:bg-krishi-dark-surface"
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejectOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button onClick={confirmReject}>{t("admin.reject")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ModerationHistory({
  log,
  lang,
  t,
}: {
  log: AdminListingModerationLog[];
  lang: "bn" | "en";
  t: (key: TranslationKey) => string;
}) {
  if (log.length === 0) {
    return (
      <section className="rounded-2xl border border-krishi-mist bg-white p-8 text-center shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
          {t("admin.listingNoHistory")}
        </p>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-krishi-mist bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <ul className="divide-y divide-krishi-mist dark:divide-krishi-dark-border">
        {log.map((entry) => (
          <li key={entry.id} className="px-5 py-4 sm:px-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <Badge variant="secondary">{t(MODERATION_ACTION_KEYS[entry.action])}</Badge>
                <p className="mt-2 text-sm text-krishi-ink dark:text-krishi-dark-text">
                  {lang === "bn" ? entry.noteBn : entry.noteEn}
                </p>
              </div>
              <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {formatRelativeTime(entry.at, lang)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  link,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  link?: string;
}) {
  const content = (
    <div className="rounded-2xl border border-krishi-mist bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">{label}</p>
          <p
            className={cn(
              "truncate font-mono text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout",
              link && "hover:underline"
            )}
          >
            {value}
          </p>
        </div>
      </div>
    </div>
  );

  if (link) {
    return (
      <Link href={link} className="block transition-opacity hover:opacity-90">
        {content}
      </Link>
    );
  }

  return content;
}

function InfoRow({
  label,
  value,
  className,
}: {
  label: string;
  value: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <dt className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
        {value}
      </dd>
    </div>
  );
}
