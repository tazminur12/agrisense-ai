"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { demoFlowSteps } from "@/components/how-it-works/how-it-works-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function DemoSection() {
  const { lang, t } = useLanguage();
  const [activeId, setActiveId] = useState(demoFlowSteps[0]?.id ?? "capture");
  const activeIndex = demoFlowSteps.findIndex((s) => s.id === activeId);
  const active = demoFlowSteps[activeIndex] ?? demoFlowSteps[0];
  const ActiveIcon = active?.icon;

  return (
    <section
      id="demo"
      className="scroll-mt-32 border-y border-krishi-mist/60 bg-krishi-mist/20 px-4 py-16 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/30 sm:px-6 sm:py-20"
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
          <div className="overflow-hidden rounded-[1.75rem] border border-krishi-mist/70 bg-white shadow-[0_24px_60px_-36px_rgba(27,77,62,0.4)] dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            <div className="flex gap-2 overflow-x-auto border-b border-krishi-mist/70 p-3 dark:border-krishi-dark-border sm:hidden">
              {demoFlowSteps.map(({ id, titleKey }, i) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveId(id)}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                    activeId === id
                      ? "bg-krishi-canopy text-white"
                      : "bg-krishi-mist/50 text-krishi-ink/60 dark:bg-krishi-dark-border dark:text-krishi-dark-text/60"
                  )}
                >
                  {String(i + 1).padStart(2, "0")} · {t(titleKey)}
                </button>
              ))}
            </div>

            <div className="grid lg:grid-cols-[260px_1fr]">
              <div className="hidden border-r border-krishi-mist/70 p-4 dark:border-krishi-dark-border sm:block lg:p-5">
                <p className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-krishi-ink/40 dark:text-krishi-dark-text/40">
                  {t("howItWorksPage.demoFlowLabel")}
                </p>
                <div className="space-y-1.5">
                  {demoFlowSteps.map(({ id, icon: Icon, titleKey }, i) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveId(id)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-all",
                        activeId === id
                          ? "bg-krishi-canopy text-white shadow-sm"
                          : "text-krishi-ink/70 hover:bg-krishi-mist/40 dark:text-krishi-dark-text/70 dark:hover:bg-krishi-dark-border/40"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                          activeId === id
                            ? "bg-white/15"
                            : "bg-krishi-mist/70 dark:bg-krishi-dark-border"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span
                          className={cn(
                            "block font-data text-[10px] font-bold",
                            activeId === id ? "text-white/55" : "text-krishi-ink/35 dark:text-krishi-dark-text/35"
                          )}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="block text-sm font-semibold">
                          {t(titleKey)}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative flex min-h-[300px] flex-col justify-between p-6 sm:min-h-[340px] sm:p-8 lg:p-10">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,185,66,0.12)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(63,140,95,0.1)_0%,transparent_45%)]"
                />

                <div className="relative">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-krishi-canopy text-white shadow-[0_12px_32px_-12px_rgba(27,77,62,0.55)]">
                    {ActiveIcon ? <ActiveIcon className="h-7 w-7" /> : null}
                  </div>
                  <h3
                    className={cn(
                      "text-2xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-3xl",
                      lang === "bn" ? "font-display-bn" : "font-display-en"
                    )}
                  >
                    {t(active.titleKey)}
                  </h3>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                    {t(active.descKey)}
                  </p>
                </div>

                <div className="relative mt-8">
                  <div className="mb-2.5 flex items-center justify-between text-xs font-medium text-krishi-ink/45 dark:text-krishi-dark-text/45">
                    <span>{t("howItWorksPage.demoProgress")}</span>
                    <span className="font-data">
                      {String(activeIndex + 1).padStart(2, "0")} / 03
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-krishi-mist dark:bg-krishi-dark-border">
                    <div
                      className="h-full rounded-full bg-krishi-canopy transition-all duration-500"
                      style={{ width: `${((activeIndex + 1) / 3) * 100}%` }}
                    />
                  </div>

                  <Button
                    asChild
                    className="mt-6 h-11 min-h-11 w-full gap-2 bg-krishi-canopy hover:bg-krishi-leaf sm:w-auto"
                  >
                    <Link href="/demo">
                      {t("howItWorksPage.demoTryCta")}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
