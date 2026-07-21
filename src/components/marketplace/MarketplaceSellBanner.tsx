"use client";

import Link from "next/link";
import { ArrowRight, Store, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function MarketplaceSellBanner() {
  const { lang, t } = useLanguage();

  return (
    <section className="relative overflow-hidden border-t border-krishi-mist/80 bg-krishi-rice py-14 dark:border-krishi-dark-border dark:bg-krishi-dark-bg sm:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_50%,rgba(27,77,62,0.08)_0%,transparent_55%)] dark:bg-[radial-gradient(ellipse_at_80%_50%,rgba(63,140,95,0.12)_0%,transparent_55%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="overflow-hidden rounded-2xl border border-krishi-canopy/20 bg-linear-to-br from-krishi-canopy via-krishi-canopy to-krishi-leaf shadow-xl shadow-krishi-canopy/15">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:p-10">
              <div>
                <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/90">
                  <Store className="h-3.5 w-3.5" />
                  {t("marketplace.freshFromFarm")}
                </span>
                <h2
                  className={cn(
                    "text-2xl font-bold leading-tight text-white sm:text-3xl",
                    lang === "bn" ? "font-display-bn" : "font-display-en"
                  )}
                >
                  {t("marketplace.sellBannerTitle")}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                  {t("marketplace.sellBannerSubtitle")}
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <BannerStat icon={Users} label={t("marketplace.sellBannerStat1")} />
                  <BannerStat icon={TrendingUp} label={t("marketplace.sellBannerStat2")} />
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button
                  asChild
                  size="lg"
                  className="h-12 min-w-[200px] bg-white text-krishi-canopy shadow-lg hover:bg-krishi-rice"
                >
                  <Link href="/register">
                    {t("marketplace.sellBannerCta")}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 min-w-[200px] border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href="/pricing">{t("publicNav.pricing")}</Link>
                </Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function BannerStat({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 text-sm text-white/85">
      <Icon className="h-4 w-4 shrink-0 text-krishi-sun" />
      <span>{label}</span>
    </div>
  );
}
