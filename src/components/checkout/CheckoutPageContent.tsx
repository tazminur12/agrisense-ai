"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import {
  calcCheckoutTotals,
  getCheckoutHref,
  parseBillingPeriod,
  paymentMethodOptions,
  resolveCheckoutPromo,
  type PaymentMethodId,
} from "@/components/checkout/checkout-data";
import {
  loadPendingReferral,
  saveAppliedCampaign,
} from "@/components/campaigns/campaign-data";
import {
  PRO_MONTHLY_PRICE,
  PRO_YEARLY_PRICE,
  pricingCardPlans,
  type BillingPeriod,
} from "@/components/pricing/pricing-data";
import { BillingToggle } from "@/components/pricing/BillingToggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";
import { cn } from "@/lib/utils";

function formatPrice(amount: number, lang: string) {
  return amount.toLocaleString(lang === "bn" ? "bn-BD" : "en-US");
}

function CheckoutInner() {
  const { lang, t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();

  const planParam = searchParams.get("plan");
  const initialBilling = parseBillingPeriod(searchParams.get("billing"));

  const [billing, setBilling] = useState<BillingPeriod>(initialBilling);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState<PaymentMethodId>("bkash");
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoPercent, setPromoPercent] = useState(0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const proPlan = pricingCardPlans.find((p) => p.id === "pro")!;
  const totals = useMemo(
    () => calcCheckoutTotals(billing, promoApplied, promoPercent),
    [billing, promoApplied, promoPercent]
  );

  const isValidPlan = planParam === "pro" || planParam === null;

  useEffect(() => {
    const fromQuery = searchParams.get("promo")?.trim();
    const pending = loadPendingReferral();
    const seed = fromQuery || pending;
    if (!seed) return;
    setPromoInput(seed.toUpperCase());
    const result = resolveCheckoutPromo(seed);
    if (!result.ok) return;
    setPromoApplied(true);
    setPromoPercent(result.discountPercent);
    saveAppliedCampaign({
      campaignId: result.campaign.id,
      code: result.campaign.code,
      discountPercent: result.discountPercent,
    });
  }, [searchParams]);

  function syncBilling(next: BillingPeriod) {
    setBilling(next);
    router.replace(getCheckoutHref(next), { scroll: false });
  }

  function applyPromo() {
    const result = resolveCheckoutPromo(promoInput);
    if (!result.ok) {
      const reasonKey =
        result.reason === "expired"
          ? "checkoutPage.toastPromoExpired"
          : result.reason === "exhausted"
            ? "checkoutPage.toastPromoExhausted"
            : result.reason === "not_started"
              ? "checkoutPage.toastPromoNotStarted"
              : result.reason === "inactive"
                ? "checkoutPage.toastPromoInactive"
                : "checkoutPage.toastPromoInvalid";
      toast.error(t(reasonKey));
      return;
    }
    setPromoApplied(true);
    setPromoPercent(result.discountPercent);
    saveAppliedCampaign({
      campaignId: result.campaign.id,
      code: result.campaign.code,
      discountPercent: result.discountPercent,
    });
    toast.success(
      `${t("checkoutPage.toastPromo")} (${result.campaign.code} · ${result.discountPercent}%)`
    );
  }

  async function handlePay() {
    if (!name.trim() || !email.trim() || !phone.trim()) {
      toast.error(t("checkoutPage.toastInvalid"));
      return;
    }
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1100));
      setSuccess(true);
      toast.success(t("checkoutPage.toastSuccess"));
    } catch {
      toast.error(t("checkoutPage.toastError"));
    } finally {
      setLoading(false);
    }
  }

  if (!isValidPlan) {
    return (
      <main className="mx-auto flex max-w-lg flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <p className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
          {t("checkoutPage.invalidPlan")}
        </p>
        <Button asChild className="mt-6 h-12 min-h-12 bg-krishi-canopy hover:bg-krishi-leaf">
          <Link href="/pricing">{t("checkoutPage.goPricing")}</Link>
        </Button>
      </main>
    );
  }

  if (success) {
    return (
      <main className="mx-auto flex max-w-lg flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:py-28">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-krishi-sprout/20 text-krishi-leaf dark:text-krishi-sprout">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1
          className={cn(
            "mt-6 text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text",
            lang === "bn" ? "font-display-bn" : "font-display-en"
          )}
        >
          {t("checkoutPage.successTitle")}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
          {t("checkoutPage.successSubtitle")}
        </p>
        <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
          <Button
            asChild
            size="lg"
            className="h-12 min-h-12 gap-2 bg-krishi-sun px-8 text-krishi-ink hover:bg-[#f7c65a]"
          >
            <Link href={`/register?plan=pro&billing=${billing}`}>
              {t("checkoutPage.successRegister")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 min-h-12 border-krishi-mist dark:border-krishi-dark-border"
          >
            <Link href={`/login?plan=pro&billing=${billing}`}>
              {t("checkoutPage.successLogin")}
            </Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col overflow-x-hidden">
      <section className="relative border-b border-krishi-mist/60 bg-[radial-gradient(ellipse_at_20%_0%,rgba(244,185,66,0.12)_0%,transparent_50%),radial-gradient(ellipse_at_90%_100%,rgba(27,77,62,0.08)_0%,transparent_45%)] px-4 pb-10 pt-10 dark:border-krishi-dark-border dark:bg-[radial-gradient(ellipse_at_20%_0%,rgba(244,185,66,0.06)_0%,transparent_50%),radial-gradient(ellipse_at_90%_100%,rgba(63,140,95,0.1)_0%,transparent_45%)] sm:px-6 sm:pb-12 sm:pt-14">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/pricing"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-krishi-leaf hover:text-krishi-canopy dark:text-krishi-sprout"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("checkoutPage.backToPricing")}
          </Link>

          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-krishi-sun">
            {t("checkoutPage.brand")}
          </p>
          <h1
            className={cn(
              "mt-3 text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-4xl lg:text-5xl",
              lang === "bn" ? "font-display-bn" : "font-display-en"
            )}
          >
            {t("checkoutPage.title")}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65 sm:text-lg">
            {t("checkoutPage.subtitle")}
          </p>

          <ol className="mt-8 flex flex-wrap gap-3 text-sm">
            {[
              t("checkoutPage.stepAccount"),
              t("checkoutPage.stepPayment"),
              t("checkoutPage.stepConfirm"),
            ].map((label, i) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 font-medium text-krishi-ink/55 dark:text-krishi-dark-text/55"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-krishi-canopy font-data text-xs font-bold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {label}
                {i < 2 ? (
                  <span className="mx-1 hidden text-krishi-ink/25 sm:inline">→</span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
          <div className="space-y-10">
            <div>
              <h2
                className={cn(
                  "text-xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text",
                  lang === "bn" ? "font-display-bn" : "font-display-en"
                )}
              >
                {t("checkoutPage.accountTitle")}
              </h2>
              <p className="mt-1.5 text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                {t("checkoutPage.accountSubtitle")}
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="checkout-name">{t("checkoutPage.nameLabel")}</Label>
                  <Input
                    id="checkout-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t("checkoutPage.namePlaceholder")}
                    autoComplete="name"
                    className="h-12 border-krishi-mist/70 dark:border-krishi-dark-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkout-email">{t("checkoutPage.emailLabel")}</Label>
                  <Input
                    id="checkout-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("checkoutPage.emailPlaceholder")}
                    autoComplete="email"
                    className="h-12 border-krishi-mist/70 dark:border-krishi-dark-border"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkout-phone">{t("checkoutPage.phoneLabel")}</Label>
                  <Input
                    id="checkout-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t("checkoutPage.phonePlaceholder")}
                    autoComplete="tel"
                    className="h-12 border-krishi-mist/70 dark:border-krishi-dark-border"
                  />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text">
                {t("checkoutPage.billingTitle")}
              </h2>
              <div className="mt-5">
                <BillingToggle period={billing} onChange={syncBilling} />
              </div>
              {billing === "yearly" ? (
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-krishi-leaf dark:text-krishi-sprout">
                  <Sparkles className="h-4 w-4" />
                  {t("checkoutPage.savingsBadge")}
                </p>
              ) : null}
            </div>

            <div>
              <h2 className="text-xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text">
                {t("checkoutPage.paymentTitle")}
              </h2>
              <p className="mt-1.5 text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                {t("checkoutPage.paymentSubtitle")}
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {paymentMethodOptions.map(({ id, icon: Icon, labelKey }) => {
                  const active = method === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setMethod(id)}
                      className={cn(
                        "flex min-h-14 items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
                        active
                          ? "border-krishi-canopy bg-krishi-canopy/5 shadow-sm dark:border-krishi-leaf dark:bg-krishi-leaf/10"
                          : "border-krishi-mist/70 hover:border-krishi-leaf/35 dark:border-krishi-dark-border"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                          active
                            ? "bg-krishi-canopy text-white dark:bg-krishi-leaf"
                            : "bg-krishi-mist/50 text-krishi-canopy dark:bg-krishi-dark-border dark:text-krishi-sprout"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                        {t(labelKey)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 space-y-2">
                <Label htmlFor="checkout-promo">{t("checkoutPage.promoLabel")}</Label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    id="checkout-promo"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder={t("checkoutPage.promoPlaceholder")}
                    disabled={promoApplied}
                    className="h-12 border-krishi-mist/70 dark:border-krishi-dark-border"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="h-12 min-h-12 shrink-0 border-krishi-mist dark:border-krishi-dark-border"
                    onClick={applyPromo}
                    disabled={promoApplied || !promoInput.trim()}
                  >
                    {promoApplied
                      ? t("checkoutPage.promoApplied")
                      : t("checkoutPage.promoApply")}
                  </Button>
                </div>
              </div>
            </div>

            <div className="lg:hidden">
              <OrderSummary
                billing={billing}
                totals={totals}
                featureKeys={proPlan.featureKeys}
                loading={loading}
                onPay={handlePay}
                lang={lang}
              />
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <OrderSummary
                billing={billing}
                totals={totals}
                featureKeys={proPlan.featureKeys}
                loading={loading}
                onPay={handlePay}
                lang={lang}
              />
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

function OrderSummary({
  billing,
  totals,
  featureKeys,
  loading,
  onPay,
  lang,
}: {
  billing: BillingPeriod;
  totals: { subtotal: number; discount: number; total: number };
  featureKeys: TranslationKey[];
  loading: boolean;
  onPay: () => void;
  lang: string;
}) {
  const { t } = useLanguage();
  const periodLabel =
    billing === "yearly"
      ? t("checkoutPage.perYear")
      : t("checkoutPage.perMonth");

  return (
    <div className="rounded-2xl border border-krishi-mist/70 bg-white p-6 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-krishi-leaf dark:text-krishi-sprout">
            {t("checkoutPage.summaryTitle")}
          </p>
          <h3
            className={cn(
              "mt-2 text-2xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text",
              lang === "bn" ? "font-display-bn" : "font-display-en"
            )}
          >
            {t("pricingPage.proName")}
          </h3>
        </div>
        <Link
          href="/pricing#plans"
          className="text-sm font-semibold text-krishi-leaf hover:underline dark:text-krishi-sprout"
        >
          {t("checkoutPage.changePlan")}
        </Link>
      </div>

      <dl className="mt-6 space-y-3 border-b border-krishi-mist/70 pb-5 dark:border-krishi-dark-border">
        <div className="flex justify-between text-sm">
          <dt className="text-krishi-ink/55 dark:text-krishi-dark-text/55">
            {t("checkoutPage.billingLabel")}
          </dt>
          <dd className="font-medium text-krishi-ink dark:text-krishi-dark-text">
            {billing === "yearly"
              ? t("checkoutPage.yearly")
              : t("checkoutPage.monthly")}
          </dd>
        </div>
        <div className="flex justify-between text-sm">
          <dt className="text-krishi-ink/55 dark:text-krishi-dark-text/55">
            {t("checkoutPage.subtotal")}
          </dt>
          <dd className="font-data font-semibold text-krishi-ink dark:text-krishi-dark-text">
            ৳{formatPrice(totals.subtotal, lang)}
          </dd>
        </div>
        {totals.discount > 0 ? (
          <div className="flex justify-between text-sm">
            <dt className="text-krishi-ink/55 dark:text-krishi-dark-text/55">
              {t("checkoutPage.discount")}
            </dt>
            <dd className="font-data font-semibold text-krishi-leaf dark:text-krishi-sprout">
              −৳{formatPrice(totals.discount, lang)}
            </dd>
          </div>
        ) : null}
        <div className="flex items-baseline justify-between pt-1">
          <dt className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {t("checkoutPage.total")}
          </dt>
          <dd>
            <span className="font-data text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-sprout">
              ৳{formatPrice(totals.total, lang)}
            </span>
            <span className="ml-1 text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {periodLabel}
            </span>
          </dd>
        </div>
        {billing === "yearly" ? (
          <p className="text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
            ≈ ৳{formatPrice(Math.round(PRO_YEARLY_PRICE / 12), lang)}
            {t("checkoutPage.perMonth")} · {t("pricingPage.yearlySavings")}
          </p>
        ) : (
          <p className="text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
            {t("pricingPage.yearlySavings")}: ৳
            {formatPrice(PRO_MONTHLY_PRICE * 12 - PRO_YEARLY_PRICE, lang)}
          </p>
        )}
      </dl>

      <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-krishi-ink/40 dark:text-krishi-dark-text/40">
        {t("checkoutPage.includedTitle")}
      </p>
      <ul className="mt-3 space-y-2.5">
        {featureKeys.map((key) => (
          <li
            key={key}
            className="flex items-start gap-2.5 text-sm text-krishi-ink/75 dark:text-krishi-dark-text/75"
          >
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf dark:text-krishi-sprout"
              strokeWidth={2.5}
            />
            {t(key)}
          </li>
        ))}
      </ul>

      <Button
        type="button"
        size="lg"
        className="mt-7 h-12 min-h-12 w-full gap-2 bg-krishi-sun text-base font-semibold text-krishi-ink hover:bg-[#f7c65a]"
        onClick={onPay}
        disabled={loading}
      >
        {loading ? t("checkoutPage.paying") : t("checkoutPage.payCta")}
        {!loading ? <ArrowRight className="h-4 w-4" /> : null}
      </Button>

      <div className="mt-5 space-y-2.5 text-xs leading-relaxed text-krishi-ink/50 dark:text-krishi-dark-text/50">
        <p className="flex items-center gap-2">
          <Lock className="h-3.5 w-3.5 text-krishi-leaf dark:text-krishi-sprout" />
          {t("checkoutPage.secureNote")}
        </p>
        <p className="flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 text-krishi-leaf dark:text-krishi-sprout" />
          {t("checkoutPage.guarantee")}
        </p>
        <p>
          {t("checkoutPage.termsPrefix")}{" "}
          <Link href="/terms" className="font-medium text-krishi-leaf underline-offset-2 hover:underline dark:text-krishi-sprout">
            {t("checkoutPage.termsLink")}
          </Link>{" "}
          {t("checkoutPage.and")}{" "}
          <Link href="/privacy" className="font-medium text-krishi-leaf underline-offset-2 hover:underline dark:text-krishi-sprout">
            {t("checkoutPage.privacyLink")}
          </Link>
        </p>
      </div>
    </div>
  );
}

function CheckoutFallback() {
  return (
    <main className="mx-auto flex max-w-6xl flex-1 flex-col px-4 py-16 sm:px-6">
      <div className="h-10 w-40 animate-pulse rounded-lg bg-krishi-mist/60 dark:bg-krishi-dark-border" />
      <div className="mt-6 h-12 w-64 animate-pulse rounded-lg bg-krishi-mist/60 dark:bg-krishi-dark-border" />
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="h-80 animate-pulse rounded-2xl bg-krishi-mist/40 dark:bg-krishi-dark-border/40" />
        <div className="h-80 animate-pulse rounded-2xl bg-krishi-mist/40 dark:bg-krishi-dark-border/40" />
      </div>
    </main>
  );
}

export function CheckoutPageContent() {
  return (
    <Suspense fallback={<CheckoutFallback />}>
      <CheckoutInner />
    </Suspense>
  );
}
