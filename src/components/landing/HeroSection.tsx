"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Play, ShieldCheck, Users } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function HeroSection() {
  const { t } = useLanguage();

  const trustPoints = [
    t("landing.trustPoint1"),
    t("landing.trustPoint2"),
    t("landing.trustPoint3"),
  ];

  return (
    <section className="relative overflow-hidden px-4 pb-8 pt-10 sm:px-6 sm:pb-12 sm:pt-14 lg:pt-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,185,66,0.2)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(63,140,95,0.12)_0%,transparent_45%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(244,185,66,0.1)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(63,140,95,0.15)_0%,transparent_45%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <ScrollReveal>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/20 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-krishi-leaf backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/60 dark:text-krishi-sprout">
            <ShieldCheck className="h-3.5 w-3.5" />
            {t("landing.heroBadge")}
          </span>

          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl lg:text-[3.35rem]">
            {t("landing.heroTitle")}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
            {t("landing.heroSubtitle")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              asChild
              className="h-12 gap-2 bg-krishi-canopy shadow-md hover:bg-krishi-leaf dark:bg-krishi-leaf dark:hover:bg-krishi-sprout dark:hover:text-krishi-ink"
            >
              <Link href="/register">
                {t("landing.startFree")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-12 gap-2">
              <Link href="/how-it-works">
                <Play className="h-4 w-4 fill-current" />
                {t("landing.watchDemo")}
              </Link>
            </Button>
          </div>

          <ul className="mt-8 space-y-2">
            {trustPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-krishi-leaf dark:text-krishi-sprout" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-krishi-mist bg-white/70 px-4 py-2.5 text-sm font-medium text-krishi-ink/80 shadow-sm backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/70 dark:text-krishi-dark-text/80">
            <Users className="h-4 w-4 text-krishi-leaf dark:text-krishi-sprout" />
            {t("landing.trustBadge")}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150} className="relative order-first lg:order-last">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-2xl border border-krishi-mist/80 shadow-2xl shadow-krishi-canopy/10 dark:border-krishi-dark-border">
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
              className="absolute inset-0 bg-linear-to-t from-krishi-canopy/40 via-krishi-canopy/5 to-transparent"
            />

            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 sm:bottom-5 sm:left-5 sm:right-5">
              <div className="rounded-xl border border-white/20 bg-white/90 px-3.5 py-2.5 shadow-lg backdrop-blur-md dark:bg-krishi-dark-surface/90">
                <p className="font-data text-lg font-bold text-krishi-canopy dark:text-krishi-sprout">
                  {t("landing.heroFloatAccuracy")}
                </p>
                <p className="text-xs text-krishi-ink/65 dark:text-krishi-dark-text/65">
                  {t("landing.heroFloatAccuracyLabel")}
                </p>
              </div>
              <div className="rounded-xl border border-white/20 bg-white/90 px-3.5 py-2.5 shadow-lg backdrop-blur-md dark:bg-krishi-dark-surface/90">
                <p className="font-data text-lg font-bold text-krishi-canopy dark:text-krishi-sprout">
                  {t("landing.heroFloatDistricts")}
                </p>
                <p className="text-xs text-krishi-ink/65 dark:text-krishi-dark-text/65">
                  {t("landing.heroFloatDistrictsLabel")}
                </p>
              </div>
            </div>
          </div>

          <div
            aria-hidden
            className="absolute -bottom-5 -left-5 -z-10 h-full w-full rounded-2xl bg-linear-to-br from-krishi-sprout/25 to-krishi-sun/20"
          />
          <div
            aria-hidden
            className="absolute -right-4 -top-4 -z-10 h-24 w-24 rounded-full bg-krishi-sun/20 blur-2xl"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
