"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Pause, Play, Zap } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/components/admin/AdminShared";
import {
  getCampaignById,
  loadCampaigns,
  patchCampaign,
  runCampaignAutomation,
  type Campaign,
  type CampaignStatus,
} from "@/components/campaigns/campaign-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const STATUS_LABEL: Record<CampaignStatus, TranslationKey> = {
  draft: "admin.campaignStatusDraft",
  scheduled: "admin.campaignStatusScheduled",
  active: "admin.campaignStatusActive",
  paused: "admin.campaignStatusPaused",
  ended: "admin.campaignStatusEnded",
};

export function AdminCampaignDetailPage() {
  const params = useParams<{ id: string }>();
  const { lang, t } = useLanguage();
  const [campaign, setCampaign] = useState<Campaign | null>(null);

  useEffect(() => {
    const { campaigns } = runCampaignAutomation(loadCampaigns());
    const found =
      campaigns.find((c) => c.id === params.id) ?? getCampaignById(params.id);
    setCampaign(found ?? null);
  }, [params.id]);

  const title = useMemo(() => {
    if (!campaign) return "";
    return lang === "bn" ? campaign.titleBn : campaign.titleEn;
  }, [campaign, lang]);

  if (!campaign) {
    return (
      <div className="space-y-4">
        <Button asChild variant="ghost" size="sm" className="gap-2">
          <Link href="/admin/campaigns">
            <ArrowLeft className="h-4 w-4" />
            {t("admin.campaignBack")}
          </Link>
        </Button>
        <p className="text-sm text-krishi-ink/70">{t("admin.campaignNotFound")}</p>
      </div>
    );
  }

  function setStatus(status: CampaignStatus) {
    patchCampaign(campaign!.id, { status });
    setCampaign({ ...campaign!, status });
    toast.success(t("admin.campaignUpdated"));
  }

  function toggleAuto(key: keyof Campaign["automation"], value: boolean) {
    const automation = { ...campaign!.automation, [key]: value };
    patchCampaign(campaign!.id, { automation });
    setCampaign({ ...campaign!, automation });
    toast.success(t("admin.campaignUpdated"));
  }

  const desc = lang === "bn" ? campaign.descBn : campaign.descEn;
  const channel = lang === "bn" ? campaign.channelBn : campaign.channelEn;
  const max = campaign.automation.maxRedemptions;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Button asChild variant="ghost" size="sm" className="gap-2">
        <Link href="/admin/campaigns">
          <ArrowLeft className="h-4 w-4" />
          {t("admin.campaignBack")}
        </Link>
      </Button>

      <AdminPageHeader
        title={title}
        description={desc}
        action={
          <div className="flex flex-wrap gap-2">
            {campaign.status !== "active" && campaign.status !== "ended" ? (
              <Button
                className="h-11 min-h-11 gap-2"
                onClick={() => setStatus("active")}
              >
                <Play className="h-4 w-4" />
                {t("admin.campaignActivate")}
              </Button>
            ) : null}
            {campaign.status === "active" ? (
              <Button
                variant="outline"
                className="h-11 min-h-11 gap-2"
                onClick={() => setStatus("paused")}
              >
                <Pause className="h-4 w-4" />
                {t("admin.campaignPause")}
              </Button>
            ) : null}
          </div>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="font-mono">
          {campaign.code}
        </Badge>
        <Badge>{t(STATUS_LABEL[campaign.status])}</Badge>
        <Badge variant="secondary">
          {t(
            campaign.type === "promo"
              ? "admin.campaignTypePromo"
              : campaign.type === "referral"
                ? "admin.campaignTypeReferral"
                : "admin.campaignTypeHybrid"
          )}
        </Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Metric
          label={t("admin.promoDiscount")}
          value={`${formatNumber(campaign.discountPercent, lang)}%`}
        />
        <Metric
          label={t("admin.promoUsed")}
          value={`${formatNumber(campaign.uses, lang)}${
            max != null ? ` / ${formatNumber(max, lang)}` : ""
          }`}
        />
        <Metric
          label={t("admin.campaignReferrerReward")}
          value={`৳${formatNumber(campaign.referrerRewardBdt, lang)}`}
        />
      </div>

      <Card className="rounded-2xl border-krishi-mist dark:border-krishi-dark-border">
        <CardHeader>
          <CardTitle className="text-base">{t("admin.campaignFlowTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-krishi-ink/75 dark:text-krishi-dark-text/75">
          <FlowStep n="01" text={t("admin.campaignFlow1")} />
          <FlowStep n="02" text={t("admin.campaignFlow2")} />
          <FlowStep n="03" text={t("admin.campaignFlow3")} />
          <FlowStep n="04" text={t("admin.campaignFlow4")} />
          <p className="pt-2 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {channel} · {formatShortDate(campaign.startAt, lang)} →{" "}
            {formatShortDate(campaign.endAt, lang)}
          </p>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-krishi-mist dark:border-krishi-dark-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Zap className="h-4 w-4 text-krishi-sun" />
            {t("admin.campaignAutomationTitle")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <AutoToggle
            label={t("admin.campaignAutoActivate")}
            checked={campaign.automation.autoActivate}
            onCheckedChange={(v) => toggleAuto("autoActivate", v)}
          />
          <AutoToggle
            label={t("admin.campaignAutoEnd")}
            checked={campaign.automation.autoEnd}
            onCheckedChange={(v) => toggleAuto("autoEnd", v)}
          />
          <AutoToggle
            label={t("admin.campaignRewardSignup")}
            checked={campaign.automation.rewardOnSignup}
            onCheckedChange={(v) => toggleAuto("rewardOnSignup", v)}
          />
          <AutoToggle
            label={t("admin.campaignRewardPayment")}
            checked={campaign.automation.rewardOnFirstPayment}
            onCheckedChange={(v) => toggleAuto("rewardOnFirstPayment", v)}
          />
          <AutoToggle
            label={t("admin.campaignNotifyLaunch")}
            checked={campaign.automation.notifyOnLaunch}
            onCheckedChange={(v) => toggleAuto("notifyOnLaunch", v)}
          />
        </CardContent>
      </Card>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <p className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
        {label}
      </p>
      <p className="mt-1 font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
        {value}
      </p>
    </div>
  );
}

function FlowStep({ n, text }: { n: string; text: string }) {
  return (
    <div className="flex gap-3">
      <span className="font-mono text-xs text-krishi-leaf">{n}</span>
      <p>{text}</p>
    </div>
  );
}

function AutoToggle({
  label,
  checked,
  onCheckedChange,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-krishi-mist/70 px-3 py-2.5 dark:border-krishi-dark-border">
      <span className="text-sm text-krishi-ink dark:text-krishi-dark-text">
        {label}
      </span>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
