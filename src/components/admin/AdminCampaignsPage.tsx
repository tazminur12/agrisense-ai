"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Megaphone,
  Plus,
  Search,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import {
  AdminPageHeader,
  AdminPagination,
  AdminStatCard,
} from "@/components/admin/AdminShared";
import {
  loadCampaigns,
  runCampaignAutomation,
  type Campaign,
  type CampaignStatus,
  type CampaignType,
} from "@/components/campaigns/campaign-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 6;

type QuickTab = "all" | CampaignStatus;

const TYPE_LABEL: Record<CampaignType, TranslationKey> = {
  promo: "admin.campaignTypePromo",
  referral: "admin.campaignTypeReferral",
  hybrid: "admin.campaignTypeHybrid",
};

const STATUS_LABEL: Record<CampaignStatus, TranslationKey> = {
  draft: "admin.campaignStatusDraft",
  scheduled: "admin.campaignStatusScheduled",
  active: "admin.campaignStatusActive",
  paused: "admin.campaignStatusPaused",
  ended: "admin.campaignStatusEnded",
};

export function AdminCampaignsPage() {
  const { lang, t } = useLanguage();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [quickTab, setQuickTab] = useState<QuickTab>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const loaded = loadCampaigns();
    const { campaigns: synced, activatedIds, endedIds } =
      runCampaignAutomation(loaded);
    setCampaigns(synced);
    if (activatedIds.length > 0) {
      toast.message(t("admin.campaignAutoActivated"), {
        description: activatedIds
          .map((id) => synced.find((c) => c.id === id)?.code)
          .filter(Boolean)
          .join(", "),
      });
    }
    if (endedIds.length > 0) {
      toast.message(t("admin.campaignAutoEnded"), {
        description: endedIds
          .map((id) => synced.find((c) => c.id === id)?.code)
          .filter(Boolean)
          .join(", "),
      });
    }
  }, [t]);

  const stats = useMemo(() => {
    const active = campaigns.filter((c) => c.status === "active").length;
    const referral = campaigns.filter(
      (c) => c.type === "referral" || c.type === "hybrid"
    ).length;
    const uses = campaigns.reduce((s, c) => s + c.uses, 0);
    return { total: campaigns.length, active, referral, uses };
  }, [campaigns]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return campaigns
      .filter((c) => {
        const matchTab = quickTab === "all" || c.status === quickTab;
        const matchSearch =
          !q ||
          c.code.toLowerCase().includes(q) ||
          c.titleEn.toLowerCase().includes(q) ||
          c.titleBn.includes(q);
        return matchTab && matchSearch;
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }, [campaigns, quickTab, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const quickTabs: { id: QuickTab; label: string; count: number }[] = [
    { id: "all", label: t("admin.filterAll"), count: stats.total },
    {
      id: "active",
      label: t("admin.campaignStatusActive"),
      count: campaigns.filter((c) => c.status === "active").length,
    },
    {
      id: "scheduled",
      label: t("admin.campaignStatusScheduled"),
      count: campaigns.filter((c) => c.status === "scheduled").length,
    },
    {
      id: "paused",
      label: t("admin.campaignStatusPaused"),
      count: campaigns.filter((c) => c.status === "paused").length,
    },
    {
      id: "ended",
      label: t("admin.campaignStatusEnded"),
      count: campaigns.filter((c) => c.status === "ended").length,
    },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.campaigns")}
        description={t("admin.campaignsDesc")}
        action={
          <Button asChild className="h-11 min-h-11 gap-2">
            <Link href="/admin/campaigns/create">
              <Plus className="h-4 w-4" />
              {t("admin.campaignCreate")}
            </Link>
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <AdminStatCard
          label={t("admin.campaignTotal")}
          value={formatNumber(stats.total, lang)}
        />
        <AdminStatCard
          label={t("admin.campaignActiveCount")}
          value={formatNumber(stats.active, lang)}
          trend={t("admin.campaignAutoHint")}
        />
        <AdminStatCard
          label={t("admin.campaignReferralCount")}
          value={formatNumber(stats.referral, lang)}
        />
        <AdminStatCard
          label={t("admin.campaignTotalUses")}
          value={formatNumber(stats.uses, lang)}
        />
      </div>

      <Card className="rounded-2xl border-krishi-mist shadow-sm dark:border-krishi-dark-border">
        <CardHeader className="gap-4 space-y-0 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {quickTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setQuickTab(tab.id);
                  setPage(1);
                }}
                className={cn(
                  "inline-flex h-10 min-h-10 items-center gap-2 rounded-full border px-3 text-sm",
                  quickTab === tab.id
                    ? "border-krishi-canopy bg-krishi-canopy text-white"
                    : "border-krishi-mist bg-white text-krishi-ink/70 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text/70"
                )}
              >
                {tab.label}
                <span className="font-mono text-xs opacity-80">
                  {formatNumber(tab.count, lang)}
                </span>
              </button>
            ))}
          </div>
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={t("admin.campaignSearch")}
              className="h-11 pl-9"
            />
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {paged.length === 0 ? (
            <div className="flex flex-col items-center py-12 text-center">
              <Megaphone className="h-10 w-10 text-krishi-leaf" />
              <p className="mt-3 text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                {t("admin.campaignEmpty")}
              </p>
            </div>
          ) : (
            paged.map((campaign) => {
              const title =
                lang === "bn" ? campaign.titleBn : campaign.titleEn;
              const channel =
                lang === "bn" ? campaign.channelBn : campaign.channelEn;
              return (
                <Link
                  key={campaign.id}
                  href={`/admin/campaigns/${campaign.id}`}
                  className="block rounded-xl border border-krishi-mist/80 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-krishi-canopy dark:text-krishi-sprout">
                          {campaign.code}
                        </span>
                        <Badge variant="outline">{t(TYPE_LABEL[campaign.type])}</Badge>
                        <Badge
                          variant={
                            campaign.status === "active"
                              ? "default"
                              : campaign.status === "scheduled"
                                ? "warning"
                                : "secondary"
                          }
                        >
                          {t(STATUS_LABEL[campaign.status])}
                        </Badge>
                        {campaign.automation.autoActivate ? (
                          <span className="inline-flex items-center gap-1 text-xs text-krishi-leaf">
                            <Zap className="h-3 w-3" />
                            {t("admin.campaignAutoBadge")}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 font-medium text-krishi-ink dark:text-krishi-dark-text">
                        {title}
                      </p>
                      <p className="mt-1 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                        {channel} · {formatNumber(campaign.discountPercent, lang)}
                        % · {formatShortDate(campaign.startAt, lang)} →{" "}
                        {formatShortDate(campaign.endAt, lang)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-4 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="h-3.5 w-3.5" />
                        {formatNumber(campaign.uses, lang)} {t("admin.promoUsed")}
                      </span>
                      {(campaign.type === "referral" ||
                        campaign.type === "hybrid") && (
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5" />
                          ৳{formatNumber(campaign.referrerRewardBdt, lang)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })
          )}

          <AdminPagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
            label={`${formatNumber(filtered.length, lang)} ${t("admin.promoListed")}`}
          />
        </CardContent>
      </Card>
    </div>
  );
}
