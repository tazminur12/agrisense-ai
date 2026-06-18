"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { demoFlowSteps } from "@/components/how-it-works/how-it-works-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function DemoSection() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState(demoFlowSteps[0]?.id ?? "capture");
  const activeIndex = demoFlowSteps.findIndex((s) => s.id === activeId);
  const active = demoFlowSteps[activeIndex] ?? demoFlowSteps[0];
  const ActiveIcon = active?.icon;

  return (
    <section
      id="demo"
      className="scroll-mt-32 bg-linear-to-b from-krishi-mist/40 via-krishi-mist/20 to-transparent px-4 py-16 dark:from-krishi-dark-surface/40 dark:via-krishi-dark-surface/20 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-12">
          <LandingSectionHeader
            badge={t("howItWorksPage.demoBadge")}
            title={t("howItWorksPage.demoTitle")}
            subtitle={t("howItWorksPage.demoSubtitle")}
          />
        </ScrollReveal>

        <ScrollReveal>
          <div className="overflow-hidden rounded-3xl border border-krishi-mist/80 bg-white shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            <div className="grid lg:grid-cols-[280px_1fr]">
              <div className="border-b border-krishi-mist p-4 dark:border-krishi-dark-border lg:border-b-0 lg:border-r">
                <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
                  {t("howItWorksPage.demoFlowLabel")}
                </p>
                <div className="space-y-2">
                  {demoFlowSteps.map(({ id, icon: Icon, titleKey }, i) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveId(id)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all",
                        activeId === id
                          ? "border-krishi-canopy bg-krishi-canopy/8 shadow-sm dark:border-krishi-leaf dark:bg-krishi-leaf/10"
                          : "border-transparent hover:border-krishi-mist hover:bg-krishi-mist/30 dark:hover:border-krishi-dark-border dark:hover:bg-krishi-dark-border/30"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                          activeId === id
                            ? "bg-krishi-canopy text-white dark:bg-krishi-leaf"
                            : "bg-krishi-mist/70 text-krishi-ink/50 dark:bg-krishi-dark-border dark:text-krishi-dark-text/50"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-data text-[10px] font-bold text-krishi-ink/35 dark:text-krishi-dark-text/35">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="block text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                          {t(titleKey)}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative flex min-h-[320px] flex-col justify-between p-6 sm:p-8 lg:min-h-[380px]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,185,66,0.12)_0%,transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(63,140,95,0.1)_0%,transparent_50%)]"
                />

                <div className="relative">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-krishi-canopy via-krishi-leaf to-krishi-sun text-white shadow-md">
                    {ActiveIcon ? <ActiveIcon className="h-8 w-8" /> : null}
                  </div>
                  <h3 className="text-2xl font-bold text-krishi-ink dark:text-krishi-dark-text">
                    {t(active.titleKey)}
                  </h3>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
                    {t(active.descKey)}
                  </p>
                </div>

                <div className="relative mt-8">
                  <div className="mb-3 flex items-center justify-between text-xs font-medium text-krishi-ink/50 dark:text-krishi-dark-text/50">
                    <span>{t("howItWorksPage.demoProgress")}</span>
                    <span className="font-data">
                      {String(activeIndex + 1).padStart(2, "0")} / 03
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-krishi-mist dark:bg-krishi-dark-border">
                    <div
                      className="h-full rounded-full bg-linear-to-r from-krishi-canopy via-krishi-leaf to-krishi-sun transition-all duration-500"
                      style={{ width: `${((activeIndex + 1) / 3) * 100}%` }}
                    />
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Button asChild className="gap-2 bg-krishi-canopy hover:bg-krishi-leaf">
                      <Link href="/register">
                        {t("howItWorksPage.demoTryCta")}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <p className="inline-flex items-center gap-2 text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                      <Play className="h-4 w-4 text-krishi-leaf dark:text-krishi-sprout" />
                      {t("howItWorksPage.demoPlaceholder")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
