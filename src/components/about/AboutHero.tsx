"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { aboutTrustPills } from "@/components/about/about-data";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function AboutHero() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden px-4 pb-8 pt-10 sm:px-6 sm:pb-12 sm:pt-14">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(244,185,66,0.16)_0%,transparent_52%),radial-gradient(ellipse_at_bottom_right,rgba(63,140,95,0.12)_0%,transparent_48%)] dark:bg-[radial-gradient(ellipse_at_top_left,rgba(244,185,66,0.08)_0%,transparent_52%),radial-gradient(ellipse_at_bottom_right,rgba(63,140,95,0.14)_0%,transparent_48%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-krishi-leaf backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/70 dark:text-krishi-sprout">
            <Leaf className="h-3.5 w-3.5" />
            {t("aboutPage.eyebrow")}
          </span>

          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl lg:text-[3.2rem]">
            {t("aboutPage.heroTitle")}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
            {t("aboutPage.heroSubtitle")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              asChild
              className="h-12 gap-2 bg-krishi-canopy shadow-md hover:bg-krishi-leaf"
            >
              <Link href="/register">
                {t("aboutPage.heroCta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-12 gap-2">
              <Link href="/contact">{t("aboutPage.heroContact")}</Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {aboutTrustPills.map((key) => (
              <span
                key={key}
                className="inline-flex items-center rounded-full border border-krishi-mist bg-white/80 px-3.5 py-2 text-sm font-medium text-krishi-ink/80 shadow-sm backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80 dark:text-krishi-dark-text/80"
              >
                {t(key)}
              </span>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="relative overflow-hidden rounded-2xl border border-krishi-mist/80 shadow-lg dark:border-krishi-dark-border">
            <div className="relative aspect-[4/3] sm:aspect-[5/4]">
              <Image
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=900&q=80"
                alt={t("aboutPage.storyImageAlt")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-krishi-canopy/70 via-krishi-canopy/10 to-transparent"
              />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
              <div className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-krishi-sun/20 text-krishi-sun">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      {t("aboutPage.heroCoverage")}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-white/85">
                      {t("aboutPage.heroCoverageDesc")}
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
