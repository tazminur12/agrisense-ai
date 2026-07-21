"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, TrendingUp } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import {
  calculateRoi,
  roiCrops,
  roiPlans,
} from "@/components/roi/roi-data";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/hooks/useLanguage";

function formatBdt(amount: number, lang: "bn" | "en") {
  const locale = lang === "bn" ? "bn-BD" : "en-BD";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function RoiCalculatorPageContent() {
  const { t, lang } = useLanguage();
  const [cropId, setCropId] = useState(roiCrops[0]?.id ?? "tomato");
  const [planId, setPlanId] = useState(roiPlans[1]?.id ?? "pro");
  const [farmBigha, setFarmBigha] = useState(3);
  const [lossPercent, setLossPercent] = useState(15);

  const crop = roiCrops.find((c) => c.id === cropId) ?? roiCrops[0]!;
  const plan = roiPlans.find((p) => p.id === planId) ?? roiPlans[0]!;

  const results = useMemo(
    () =>
      calculateRoi({
        farmBigha,
        crop,
        lossPercent,
        planMonthlyBdt: plan.monthlyBdt,
      }),
    [farmBigha, crop, lossPercent, plan.monthlyBdt]
  );

  return (
    <main className="flex flex-1 flex-col">
      <section className="relative overflow-hidden px-4 pb-8 pt-10 sm:px-6 sm:pb-12 sm:pt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(244,185,66,0.16)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(27,77,62,0.1)_0%,transparent_45%)]"
        />
        <div className="relative mx-auto max-w-7xl text-center">
          <ScrollReveal>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-krishi-leaf backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/70 dark:text-krishi-sprout">
              <Calculator className="h-3.5 w-3.5" />
              {t("roiPage.heroBadge")}
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl">
              {t("roiPage.title")}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
              {t("roiPage.subtitle")}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2">
            <ScrollReveal>
              <div className="rounded-3xl border border-krishi-mist/80 bg-white p-6 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-8">
                <LandingSectionHeader
                  align="left"
                  badge={t("roiPage.inputsBadge")}
                  title={t("roiPage.inputsTitle")}
                  subtitle={t("roiPage.inputsSubtitle")}
                  className="mb-8"
                />

                <div className="space-y-6">
                  <div>
                    <Label htmlFor="roi-crop">{t("roiPage.cropLabel")}</Label>
                    <Select value={cropId} onValueChange={setCropId}>
                      <SelectTrigger id="roi-crop" className="mt-1.5">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {roiCrops.map((item) => (
                          <SelectItem key={item.id} value={item.id}>
                            {t(item.nameKey)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="roi-plan">{t("roiPage.planLabel")}</Label>
                    <Select value={planId} onValueChange={setPlanId}>
                      <SelectTrigger id="roi-plan" className="mt-1.5">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {roiPlans.map((item) => (
                          <SelectItem key={item.id} value={item.id}>
                            {t(item.nameKey)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="roi-bigha">{t("roiPage.farmSizeLabel")}</Label>
                      <span className="font-data text-sm font-semibold text-krishi-canopy dark:text-krishi-sprout">
                        {farmBigha} {t("roiPage.bighaUnit")}
                      </span>
                    </div>
                    <input
                      id="roi-bigha"
                      type="range"
                      min={1}
                      max={20}
                      step={1}
                      value={farmBigha}
                      onChange={(e) => setFarmBigha(Number(e.target.value))}
                      className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-krishi-mist accent-krishi-canopy dark:bg-krishi-dark-border"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="roi-loss">{t("roiPage.lossLabel")}</Label>
                      <span className="font-data text-sm font-semibold text-krishi-canopy dark:text-krishi-sprout">
                        {lossPercent}%
                      </span>
                    </div>
                    <input
                      id="roi-loss"
                      type="range"
                      min={5}
                      max={35}
                      step={1}
                      value={lossPercent}
                      onChange={(e) => setLossPercent(Number(e.target.value))}
                      className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-krishi-mist accent-krishi-canopy dark:bg-krishi-dark-border"
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="rounded-3xl border border-krishi-canopy/20 bg-linear-to-br from-krishi-canopy/8 via-white to-krishi-sun/10 p-6 shadow-sm dark:border-krishi-leaf/20 dark:from-krishi-leaf/10 dark:via-krishi-dark-surface dark:to-krishi-sun/5 sm:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-krishi-canopy text-white dark:bg-krishi-leaf">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-krishi-ink dark:text-krishi-dark-text">
                      {t("roiPage.resultsTitle")}
                    </h2>
                    <p className="text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                      {t("roiPage.resultsSubtitle")}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <ResultCard
                    label={t("roiPage.annualSavings")}
                    value={formatBdt(results.totalSavings, lang)}
                    highlight
                  />
                  <ResultCard
                    label={t("roiPage.netBenefit")}
                    value={formatBdt(results.netBenefit, lang)}
                  />
                  <ResultCard
                    label={t("roiPage.roiPercent")}
                    value={`${Math.round(results.roiPercent)}%`}
                  />
                  <ResultCard
                    label={t("roiPage.payback")}
                    value={
                      plan.monthlyBdt === 0
                        ? t("roiPage.paybackFree")
                        : t("roiPage.paybackMonths").replace(
                            "{months}",
                            String(results.paybackMonths)
                          )
                    }
                  />
                </div>

                <div className="mt-6 space-y-2 rounded-xl border border-krishi-mist/80 bg-white/70 p-4 text-sm dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
                  <BreakdownRow
                    label={t("roiPage.breakdownDisease")}
                    value={formatBdt(results.diseaseSavings, lang)}
                  />
                  <BreakdownRow
                    label={t("roiPage.breakdownWeather")}
                    value={formatBdt(results.weatherSavings, lang)}
                  />
                  <BreakdownRow
                    label={t("roiPage.breakdownMarket")}
                    value={formatBdt(results.marketPremium, lang)}
                  />
                  <BreakdownRow
                    label={t("roiPage.breakdownCost")}
                    value={formatBdt(results.annualCost, lang)}
                  />
                </div>

                <p className="mt-4 text-xs leading-relaxed text-krishi-ink/55 dark:text-krishi-dark-text/55">
                  {t("roiPage.disclaimer")}
                </p>

                <Button size="lg" asChild className="mt-6 w-full gap-2 bg-krishi-canopy hover:bg-krishi-leaf">
                  <Link href="/register">
                    {t("roiPage.cta")}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}

function ResultCard({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={
        highlight
          ? "rounded-xl border border-krishi-canopy/25 bg-krishi-canopy/10 p-4 dark:border-krishi-leaf/25 dark:bg-krishi-leaf/10"
          : "rounded-xl border border-krishi-mist/80 bg-white/80 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40"
      }
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
        {label}
      </p>
      <p className="mt-1 font-data text-2xl font-bold text-krishi-canopy dark:text-krishi-sprout">
        {value}
      </p>
    </div>
  );
}

function BreakdownRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-krishi-ink/70 dark:text-krishi-dark-text/70">{label}</span>
      <span className="font-data font-semibold text-krishi-ink dark:text-krishi-dark-text">
        {value}
      </span>
    </div>
  );
}

