"use client";

import Image from "next/image";
import Link from "next/link";
import { Users } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-krishi-sun/25 via-krishi-rice to-krishi-rice dark:from-krishi-canopy/35 dark:via-krishi-dark-bg dark:to-krishi-dark-bg"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal>
          <p className="mb-4 text-sm font-medium text-krishi-leaf dark:text-krishi-sprout">
            {t("brand.tagline")}
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
            {t("landing.heroTitle")}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
            {t("landing.heroSubtitle")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button size="lg" asChild>
              <Link href="/register">{t("landing.startFree")}</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/how-it-works">{t("landing.watchDemo")}</Link>
            </Button>
          </div>

          <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-krishi-mist bg-white/60 px-4 py-2 text-sm font-medium text-krishi-ink/80 backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/60 dark:text-krishi-dark-text/80">
            <Users className="h-4 w-4 text-krishi-leaf" />
            {t("landing.trustBadge")}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={150} className="relative order-first lg:order-last">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-2xl border border-krishi-mist shadow-xl dark:border-krishi-dark-border">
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
              className="absolute inset-0 bg-gradient-to-t from-krishi-canopy/30 to-transparent"
            />
          </div>
          <div
            aria-hidden
            className="absolute -bottom-4 -left-4 -z-10 h-full w-full rounded-2xl bg-krishi-sprout/20"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
