"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const { lang, t } = useLanguage();

  const trustPoints = [
    t("landing.trustPoint1"),
    t("landing.trustPoint2"),
    t("landing.trustPoint3"),
  ];

  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:pt-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(244,185,66,0.2)_0%,transparent_48%),radial-gradient(ellipse_at_85%_100%,rgba(27,77,62,0.12)_0%,transparent_50%)] dark:bg-[radial-gradient(ellipse_at_15%_0%,rgba(244,185,66,0.1)_0%,transparent_48%),radial-gradient(ellipse_at_85%_100%,rgba(63,140,95,0.14)_0%,transparent_50%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-8 h-64 w-64 rounded-full bg-krishi-sun/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-krishi-leaf/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <ScrollReveal>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/25 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-krishi-leaf shadow-sm backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/80 dark:text-krishi-sprout">
            <Sparkles className="h-3.5 w-3.5" />
            {t("landing.heroBadge")}
          </span>

          <h1
            className={cn(
              "text-4xl font-bold leading-[1.08] tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl lg:text-[3.5rem]",
              lang === "bn" ? "font-display-bn" : "font-display-en"
            )}
          >
            {t("landing.heroTitle")}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
            {t("landing.heroSubtitle")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              asChild
              className="h-12 gap-2 bg-krishi-canopy px-8 shadow-lg shadow-krishi-canopy/20 hover:bg-krishi-leaf"
            >
              <Link href="/register">
                {t("landing.startFree")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="h-12 gap-2 border-krishi-mist bg-white/70 backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/70"
            >
              <Link href="/demo">
                <Play className="h-4 w-4 fill-current" />
                {t("landing.watchDemo")}
              </Link>
            </Button>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <QuickLinkPill href="/roi-calculator" icon={Calculator} label={t("landing.heroRoi")} />
            <QuickLinkPill href="/marketplace" icon={ShieldCheck} label={t("landing.heroMarketplace")} />
          </div>

          <ul className="mt-8 space-y-2.5">
            {trustPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2.5 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-krishi-leaf dark:text-krishi-sprout" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-krishi-mist bg-white/80 px-4 py-2.5 text-sm font-medium text-krishi-ink/80 shadow-sm backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80 dark:text-krishi-dark-text/80">
            <Users className="h-4 w-4 text-krishi-leaf dark:text-krishi-sprout" />
            {t("landing.trustBadge")}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150} className="relative order-first lg:order-last">
          <div className="relative mx-auto aspect-4/3 w-full max-w-xl overflow-hidden rounded-2xl border border-krishi-mist/80 shadow-2xl shadow-krishi-canopy/15 dark:border-krishi-dark-border">
            <Image
              src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80"
              alt={t("landing.heroImageAlt")}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-krishi-canopy/50 via-krishi-canopy/10 to-transparent"
            />

            <div className="absolute left-4 top-4 rounded-xl border border-white/25 bg-white/90 px-3 py-2 shadow-lg backdrop-blur-md dark:bg-krishi-dark-surface/90">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-krishi-leaf dark:text-krishi-sprout">
                {t("landing.heroLiveLabel")}
              </p>
              <p className="font-data text-sm font-bold text-krishi-canopy dark:text-krishi-sprout">
                {t("landing.heroLiveValue")}
              </p>
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 sm:bottom-5 sm:left-5 sm:right-5">
              <FloatStat
                value={t("landing.heroFloatAccuracy")}
                label={t("landing.heroFloatAccuracyLabel")}
              />
              <FloatStat
                value={t("landing.heroFloatDistricts")}
                label={t("landing.heroFloatDistrictsLabel")}
              />
            </div>
          </div>

          <div
            aria-hidden
            className="absolute -bottom-5 -left-5 -z-10 h-full w-full rounded-2xl bg-linear-to-br from-krishi-sprout/25 to-krishi-sun/20"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}

function FloatStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-white/25 bg-white/92 px-3.5 py-2.5 shadow-lg backdrop-blur-md dark:bg-krishi-dark-surface/92">
      <p className="font-data text-lg font-bold text-krishi-canopy dark:text-krishi-sprout">
        {value}
      </p>
      <p className="text-xs text-krishi-ink/65 dark:text-krishi-dark-text/65">{label}</p>
    </div>
  );
}

function QuickLinkPill({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-10 items-center gap-2 rounded-full border border-krishi-mist/90 bg-white/80 px-3.5 py-2 text-xs font-semibold text-krishi-ink/75 shadow-sm transition-colors hover:border-krishi-leaf/40 hover:text-krishi-canopy dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80 dark:text-krishi-dark-text/75 dark:hover:text-krishi-sprout"
    >
      <Icon className="h-3.5 w-3.5 text-krishi-leaf dark:text-krishi-sprout" />
      {label}
    </Link>
  );
}
