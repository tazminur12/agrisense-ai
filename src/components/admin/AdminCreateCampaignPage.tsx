"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/components/admin/AdminShared";
import {
  createCampaign,
  type CampaignAutomation,
  type CampaignStatus,
  type CampaignType,
} from "@/components/campaigns/campaign-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | 3 | 4;

const TYPES: CampaignType[] = ["promo", "referral", "hybrid"];

function defaultEndDate() {
  const d = new Date();
  d.setDate(d.getDate() + 60);
  return d.toISOString().slice(0, 10);
}

function defaultStartDate() {
  return new Date().toISOString().slice(0, 10);
}

export function AdminCreateCampaignPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [step, setStep] = useState<Step>(1);
  const [type, setType] = useState<CampaignType>("promo");
  const [code, setCode] = useState("AGRI");
  const [titleBn, setTitleBn] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [descBn, setDescBn] = useState("");
  const [descEn, setDescEn] = useState("");
  const [discountPercent, setDiscountPercent] = useState("10");
  const [referrerRewardBdt, setReferrerRewardBdt] = useState("100");
  const [refereeCreditBdt, setRefereeCreditBdt] = useState("50");
  const [startAt, setStartAt] = useState(defaultStartDate());
  const [endAt, setEndAt] = useState(defaultEndDate());
  const [launchNow, setLaunchNow] = useState(true);
  const [autoActivate, setAutoActivate] = useState(true);
  const [autoEnd, setAutoEnd] = useState(true);
  const [rewardOnSignup, setRewardOnSignup] = useState(true);
  const [rewardOnFirstPayment, setRewardOnFirstPayment] = useState(true);
  const [notifyOnLaunch, setNotifyOnLaunch] = useState(true);
  const [maxRedemptions, setMaxRedemptions] = useState("1000");
  const [unlimited, setUnlimited] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const steps = useMemo(
    () => [
      { n: 1 as const, label: t("admin.campaignStepType") },
      { n: 2 as const, label: t("admin.campaignStepOffer") },
      { n: 3 as const, label: t("admin.campaignStepAutomate") },
      { n: 4 as const, label: t("admin.campaignStepReview") },
    ],
    [t]
  );

  function next() {
    if (step === 1) {
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!code.trim() || !titleBn.trim() || !titleEn.trim()) {
        toast.error(t("admin.campaignFormError"));
        return;
      }
      const pct = Number(discountPercent);
      if (Number.isNaN(pct) || pct < 1 || pct > 100) {
        toast.error(t("admin.campaignFormInvalid"));
        return;
      }
      setStep(3);
      return;
    }
    if (step === 3) {
      if (!startAt || !endAt || new Date(endAt) <= new Date(startAt)) {
        toast.error(t("admin.campaignFormDates"));
        return;
      }
      setStep(4);
    }
  }

  function submit() {
    setSubmitting(true);
    const automation: CampaignAutomation = {
      autoActivate,
      autoEnd,
      rewardOnSignup: type === "promo" ? false : rewardOnSignup,
      rewardOnFirstPayment: type === "promo" ? false : rewardOnFirstPayment,
      notifyOnLaunch,
      maxRedemptions: unlimited ? null : Math.max(1, Number(maxRedemptions) || 1),
    };

    const status: CampaignStatus = launchNow
      ? "active"
      : autoActivate
        ? "scheduled"
        : "draft";

    const created = createCampaign({
      code: code.trim().toUpperCase(),
      type,
      status,
      titleBn: titleBn.trim(),
      titleEn: titleEn.trim(),
      descBn: descBn.trim() || titleBn.trim(),
      descEn: descEn.trim() || titleEn.trim(),
      discountPercent: Number(discountPercent),
      referrerRewardBdt:
        type === "promo" ? 0 : Math.max(0, Number(referrerRewardBdt) || 0),
      refereeCreditBdt:
        type === "promo" ? 0 : Math.max(0, Number(refereeCreditBdt) || 0),
      startAt: new Date(startAt).toISOString(),
      endAt: new Date(endAt).toISOString(),
      automation,
      channelBn: "অ্যাডমিন ক্যাম্পেইন ফ্লো",
      channelEn: "Admin campaign flow",
    });

    toast.success(t("admin.campaignCreated"));
    router.push(`/admin/campaigns/${created.id}`);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="gap-2 text-krishi-ink/70 hover:text-krishi-canopy dark:text-krishi-dark-text/70"
      >
        <Link href="/admin/campaigns">
          <ArrowLeft className="h-4 w-4" />
          {t("admin.campaignBack")}
        </Link>
      </Button>

      <AdminPageHeader
        title={t("admin.campaignCreate")}
        description={t("admin.campaignCreateDesc")}
      />

      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {steps.map((s) => (
          <li
            key={s.n}
            className={cn(
              "rounded-xl border px-3 py-2 text-center text-xs",
              step === s.n
                ? "border-krishi-canopy bg-krishi-canopy/10 text-krishi-canopy"
                : step > s.n
                  ? "border-krishi-sprout/50 bg-krishi-sprout/10 text-krishi-leaf"
                  : "border-krishi-mist text-krishi-ink/50 dark:border-krishi-dark-border"
            )}
          >
            <span className="font-mono">{String(s.n).padStart(2, "0")}</span>
            <p className="mt-1 font-medium">{s.label}</p>
          </li>
        ))}
      </ol>

      <Card className="rounded-2xl border-krishi-mist shadow-sm dark:border-krishi-dark-border">
        <CardContent className="space-y-5 p-6">
          {step === 1 ? (
            <div className="space-y-3">
              <p className="text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
                {t("admin.campaignStepTypeHint")}
              </p>
              {TYPES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setType(item)}
                  className={cn(
                    "flex w-full flex-col rounded-xl border p-4 text-left transition",
                    type === item
                      ? "border-krishi-canopy bg-krishi-canopy/5"
                      : "border-krishi-mist dark:border-krishi-dark-border"
                  )}
                >
                  <span className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                    {t(
                      item === "promo"
                        ? "admin.campaignTypePromo"
                        : item === "referral"
                          ? "admin.campaignTypeReferral"
                          : "admin.campaignTypeHybrid"
                    )}
                  </span>
                  <span className="mt-1 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                    {t(
                      item === "promo"
                        ? "admin.campaignTypePromoDesc"
                        : item === "referral"
                          ? "admin.campaignTypeReferralDesc"
                          : "admin.campaignTypeHybridDesc"
                    )}
                  </span>
                </button>
              ))}
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-4">
              <Field label={t("admin.promoCodeLabel")} htmlFor="camp-code">
                <Input
                  id="camp-code"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  className="font-mono uppercase"
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t("admin.campaignTitleBn")} htmlFor="titleBn">
                  <Input
                    id="titleBn"
                    value={titleBn}
                    onChange={(e) => setTitleBn(e.target.value)}
                  />
                </Field>
                <Field label={t("admin.campaignTitleEn")} htmlFor="titleEn">
                  <Input
                    id="titleEn"
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                  />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t("admin.campaignDescBn")} htmlFor="descBn">
                  <Textarea
                    id="descBn"
                    value={descBn}
                    onChange={(e) => setDescBn(e.target.value)}
                    rows={3}
                  />
                </Field>
                <Field label={t("admin.campaignDescEn")} htmlFor="descEn">
                  <Textarea
                    id="descEn"
                    value={descEn}
                    onChange={(e) => setDescEn(e.target.value)}
                    rows={3}
                  />
                </Field>
              </div>
              <Field label={t("admin.promoDiscount")} htmlFor="discount">
                <Input
                  id="discount"
                  type="number"
                  min={1}
                  max={100}
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(e.target.value)}
                />
              </Field>
              {type !== "promo" ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label={t("admin.campaignReferrerReward")}
                    htmlFor="referrer"
                  >
                    <Input
                      id="referrer"
                      type="number"
                      min={0}
                      value={referrerRewardBdt}
                      onChange={(e) => setReferrerRewardBdt(e.target.value)}
                    />
                  </Field>
                  <Field
                    label={t("admin.campaignRefereeCredit")}
                    htmlFor="referee"
                  >
                    <Input
                      id="referee"
                      type="number"
                      min={0}
                      value={refereeCreditBdt}
                      onChange={(e) => setRefereeCreditBdt(e.target.value)}
                    />
                  </Field>
                </div>
              ) : null}
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t("admin.campaignStart")} htmlFor="start">
                  <Input
                    id="start"
                    type="date"
                    value={startAt}
                    onChange={(e) => setStartAt(e.target.value)}
                  />
                </Field>
                <Field label={t("admin.campaignEnd")} htmlFor="end">
                  <Input
                    id="end"
                    type="date"
                    value={endAt}
                    onChange={(e) => setEndAt(e.target.value)}
                  />
                </Field>
              </div>

              <ToggleRow
                label={t("admin.campaignLaunchNow")}
                hint={t("admin.campaignLaunchNowHint")}
                checked={launchNow}
                onCheckedChange={setLaunchNow}
              />
              <ToggleRow
                label={t("admin.campaignAutoActivate")}
                hint={t("admin.campaignAutoActivateHint")}
                checked={autoActivate}
                onCheckedChange={setAutoActivate}
              />
              <ToggleRow
                label={t("admin.campaignAutoEnd")}
                hint={t("admin.campaignAutoEndHint")}
                checked={autoEnd}
                onCheckedChange={setAutoEnd}
              />
              {type !== "promo" ? (
                <>
                  <ToggleRow
                    label={t("admin.campaignRewardSignup")}
                    hint={t("admin.campaignRewardSignupHint")}
                    checked={rewardOnSignup}
                    onCheckedChange={setRewardOnSignup}
                  />
                  <ToggleRow
                    label={t("admin.campaignRewardPayment")}
                    hint={t("admin.campaignRewardPaymentHint")}
                    checked={rewardOnFirstPayment}
                    onCheckedChange={setRewardOnFirstPayment}
                  />
                </>
              ) : null}
              <ToggleRow
                label={t("admin.campaignNotifyLaunch")}
                hint={t("admin.campaignNotifyLaunchHint")}
                checked={notifyOnLaunch}
                onCheckedChange={setNotifyOnLaunch}
              />
              <ToggleRow
                label={t("admin.campaignUnlimited")}
                hint={t("admin.campaignUnlimitedHint")}
                checked={unlimited}
                onCheckedChange={setUnlimited}
              />
              {!unlimited ? (
                <Field label={t("admin.promoMaxUses")} htmlFor="max">
                  <Input
                    id="max"
                    type="number"
                    min={1}
                    value={maxRedemptions}
                    onChange={(e) => setMaxRedemptions(e.target.value)}
                  />
                </Field>
              ) : null}
            </div>
          ) : null}

          {step === 4 ? (
            <div className="space-y-3 rounded-xl border border-krishi-mist/80 bg-krishi-rice/60 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
              <ReviewRow label={t("admin.promoCodeLabel")} value={code.toUpperCase()} mono />
              <ReviewRow
                label={t("admin.campaignTypeLabel")}
                value={t(
                  type === "promo"
                    ? "admin.campaignTypePromo"
                    : type === "referral"
                      ? "admin.campaignTypeReferral"
                      : "admin.campaignTypeHybrid"
                )}
              />
              <ReviewRow label={t("admin.promoDiscount")} value={`${discountPercent}%`} />
              <ReviewRow
                label={t("admin.campaignWindow")}
                value={`${startAt} → ${endAt}`}
              />
              <ReviewRow
                label={t("admin.campaignStatusLabel")}
                value={t(
                  launchNow
                    ? "admin.campaignStatusActive"
                    : autoActivate
                      ? "admin.campaignStatusScheduled"
                      : "admin.campaignStatusDraft"
                )}
              />
              <p className="pt-2 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("admin.campaignReviewHint")}
              </p>
            </div>
          ) : null}

          <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-between">
            <Button
              type="button"
              variant="outline"
              className="h-11 min-h-11"
              disabled={step === 1 || submitting}
              onClick={() => setStep((s) => (s > 1 ? ((s - 1) as Step) : s))}
            >
              <ArrowLeft className="h-4 w-4" />
              {t("admin.campaignPrev")}
            </Button>
            {step < 4 ? (
              <Button
                type="button"
                className="h-11 min-h-11"
                onClick={next}
              >
                {t("admin.campaignNext")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="button"
                className="h-11 min-h-11"
                disabled={submitting}
                onClick={submit}
              >
                <Check className="h-4 w-4" />
                {t("admin.campaignPublish")}
              </Button>
            )}
          </div>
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
    <div className="space-y-1.5">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}

function ToggleRow({
  label,
  hint,
  checked,
  onCheckedChange,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-krishi-mist/70 px-3 py-3 dark:border-krishi-dark-border">
      <div>
        <p className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
          {label}
        </p>
        <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
          {hint}
        </p>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}

function ReviewRow({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-krishi-ink/60 dark:text-krishi-dark-text/60">
        {label}
      </span>
      <span
        className={cn(
          "font-medium text-krishi-ink dark:text-krishi-dark-text",
          mono && "font-mono"
        )}
      >
        {value}
      </span>
    </div>
  );
}
