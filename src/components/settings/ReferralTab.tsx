"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Gift, Share2, Users } from "lucide-react";
import { toast } from "sonner";
import {
  findReferralCampaign,
  getShareMessage,
  loadCampaigns,
  mockUserReferralProfile,
  runCampaignAutomation,
} from "@/components/campaigns/campaign-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const INVITE_STATUS: Record<
  "pending" | "signed_up" | "paid" | "rewarded",
  TranslationKey
> = {
  pending: "settings.referralStatusPending",
  signed_up: "settings.referralStatusSignedUp",
  paid: "settings.referralStatusPaid",
  rewarded: "settings.referralStatusRewarded",
};

export function ReferralTab() {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState<"code" | "link" | "msg" | null>(null);

  const profile = mockUserReferralProfile;
  const campaign = useMemo(() => {
    const { campaigns } = runCampaignAutomation(loadCampaigns());
    return findReferralCampaign(campaigns);
  }, []);

  const origin =
    typeof window !== "undefined" ? window.location.origin : "";
  const shareUrl = `${origin}${profile.sharePath}`;
  const message = getShareMessage(profile, lang);

  async function copy(kind: "code" | "link" | "msg", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      toast.success(t("settings.referralCopied"));
      setTimeout(() => setCopied(null), 1600);
    } catch {
      toast.error(t("settings.referralCopyFailed"));
    }
  }

  async function nativeShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "AgriSense AI",
          text: message,
          url: shareUrl,
        });
        return;
      } catch {
        // fall through to copy
      }
    }
    await copy("msg", message);
  }

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl border-krishi-mist shadow-sm dark:border-krishi-dark-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-krishi-canopy dark:text-krishi-sprout" />
            {t("settings.referralTitle")}
          </CardTitle>
          <CardDescription>{t("settings.referralDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {campaign ? (
            <div className="rounded-xl border border-krishi-sprout/40 bg-krishi-sprout/10 px-4 py-3 text-sm text-krishi-ink dark:text-krishi-dark-text">
              <p className="font-medium">
                {lang === "bn" ? campaign.titleBn : campaign.titleEn}
              </p>
              <p className="mt-1 text-xs text-krishi-ink/65 dark:text-krishi-dark-text/65">
                {t("settings.referralRewardHint")} ·{" "}
                {formatNumber(campaign.discountPercent, lang)}% / ৳
                {formatNumber(campaign.referrerRewardBdt, lang)}
              </p>
            </div>
          ) : (
            <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("settings.referralInactive")}
            </p>
          )}

          <div className="grid gap-3 sm:grid-cols-3">
            <Stat
              label={t("settings.referralInvited")}
              value={formatNumber(profile.invited, lang)}
            />
            <Stat
              label={t("settings.referralConverted")}
              value={formatNumber(profile.converted, lang)}
            />
            <Stat
              label={t("settings.referralEarned")}
              value={`৳${formatNumber(profile.earnedBdt, lang)}`}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
              {t("settings.referralYourCode")}
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input
                readOnly
                value={profile.code}
                className="h-11 font-mono"
              />
              <Button
                type="button"
                variant="outline"
                className="h-11 min-h-11"
                onClick={() => copy("code", profile.code)}
              >
                {copied === "code" ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {t("settings.referralCopyCode")}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
              {t("settings.referralYourLink")}
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input readOnly value={shareUrl} className="h-11 text-xs sm:text-sm" />
              <Button
                type="button"
                variant="outline"
                className="h-11 min-h-11"
                onClick={() => copy("link", shareUrl)}
              >
                {copied === "link" ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {t("settings.referralCopyLink")}
              </Button>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              type="button"
              className="h-11 min-h-11"
              onClick={nativeShare}
            >
              <Share2 className="h-4 w-4" />
              {t("settings.referralShare")}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-11 min-h-11"
              onClick={() => copy("msg", message)}
            >
              <Copy className="h-4 w-4" />
              {t("settings.referralCopyMsg")}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-krishi-mist shadow-sm dark:border-krishi-dark-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Users className="h-4 w-4" />
            {t("settings.referralInvitesTitle")}
          </CardTitle>
          <CardDescription>
            {t("settings.referralPending")}: ৳
            {formatNumber(profile.pendingBdt, lang)}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {profile.invites.map((invite) => (
            <div
              key={invite.id}
              className="flex flex-col gap-2 rounded-xl border border-krishi-mist/80 px-3 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-krishi-dark-border"
            >
              <div>
                <p className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                  {lang === "bn" ? invite.refereeNameBn : invite.refereeNameEn}
                </p>
                <p className="mt-0.5 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                  {formatShortDate(invite.createdAt, lang)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {invite.rewardBdt ? (
                  <span className="font-mono text-xs text-krishi-leaf">
                    ৳{formatNumber(invite.rewardBdt, lang)}
                  </span>
                ) : null}
                <Badge variant="outline">{t(INVITE_STATUS[invite.status])}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-krishi-mist/80 bg-krishi-rice/50 px-3 py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
      <p className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
        {label}
      </p>
      <p className="mt-1 font-mono text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
        {value}
      </p>
    </div>
  );
}
