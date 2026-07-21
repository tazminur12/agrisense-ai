"use client";

import Link from "next/link";
import { ArrowRight, Handshake } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { PartnerLogoCard } from "@/components/partners/PartnerLogoCard";
import {
  partnerCategories,
  partnerStats,
  partners,
} from "@/components/partners/partners-data";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function PartnersPageContent() {
  const { t } = useLanguage();

  return (
    <main className="flex flex-1 flex-col">
      <section className="relative overflow-hidden px-4 pb-8 pt-10 sm:px-6 sm:pb-12 sm:pt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,185,66,0.15)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(27,77,62,0.1)_0%,transparent_45%)]"
        />
        <div className="relative mx-auto max-w-7xl text-center">
          <ScrollReveal>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-krishi-leaf backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/70 dark:text-krishi-sprout">
              <Handshake className="h-3.5 w-3.5" />
              {t("partnersPage.heroBadge")}
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl">
              {t("partnersPage.title")}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
              {t("partnersPage.subtitle")}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-y border-krishi-mist/80 bg-krishi-mist/25 px-4 py-10 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/40 sm:px-6">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 md:grid-cols-4">
          {partnerStats.map(({ valueKey, labelKey }, i) => (
            <ScrollReveal key={valueKey} delay={i * 60}>
              <div className="text-center">
                <p className="font-data text-3xl font-bold text-krishi-canopy dark:text-krishi-sprout">
                  {t(valueKey)}
                </p>
                <p className="mt-1 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                  {t(labelKey)}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-12">
            <LandingSectionHeader
              badge={t("partnersPage.gridBadge")}
              title={t("partnersPage.gridTitle")}
              subtitle={t("partnersPage.gridSubtitle")}
            />
          </ScrollReveal>

          {partnerCategories.map((category) => {
            const categoryPartners = partners.filter((p) => p.category === category.id);
            if (categoryPartners.length === 0) return null;
            const Icon = category.icon;

            return (
              <div key={category.id} className="mb-14 last:mb-0">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold text-krishi-ink dark:text-krishi-dark-text">
                    {t(category.labelKey)}
                  </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {categoryPartners.map((partner, i) => (
                    <ScrollReveal key={partner.id} delay={i * 80}>
                      <PartnerLogoCard partner={partner} variant="grid" />
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-linear-to-b from-krishi-mist/40 to-transparent px-4 py-16 dark:from-krishi-dark-surface/40 sm:px-6 sm:py-20">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-krishi-canopy dark:text-krishi-dark-text">
            {t("partnersPage.ctaTitle")}
          </h2>
          <p className="mt-4 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("partnersPage.ctaSubtitle")}
          </p>
          <Button size="lg" asChild className="mt-8 gap-2 bg-krishi-canopy hover:bg-krishi-leaf">
            <Link href="/contact">
              {t("partnersPage.ctaButton")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </ScrollReveal>
      </section>
    </main>
  );
}
