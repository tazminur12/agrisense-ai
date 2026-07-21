"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import {
  getSecurityBodies,
  SECURITY_LAST_UPDATED,
  securityPillars,
  securitySectionMeta,
} from "@/lib/legal/security-content";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function SecurityPageContent() {
  const { lang, t } = useLanguage();
  const bodies = getSecurityBodies(lang);

  const sections = securitySectionMeta.map((meta) => {
    const body = bodies.find((b) => b.id === meta.id);
    return {
      id: meta.id,
      titleKey: meta.titleKey,
      paragraphs: body?.paragraphs ?? [],
    };
  });

  return (
    <main className="flex flex-1 flex-col">
      <section className="relative overflow-hidden px-4 pb-6 pt-10 sm:px-6 sm:pb-10 sm:pt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(27,77,62,0.12)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(63,140,95,0.1)_0%,transparent_45%)]"
        />
        <div className="relative mx-auto max-w-7xl text-center">
          <ScrollReveal>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-krishi-leaf backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/70 dark:text-krishi-sprout">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t("securityPage.heroBadge")}
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl">
              {t("securityPage.title")}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
              {t("securityPage.subtitle")}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-10">
            <LandingSectionHeader
              badge={t("securityPage.pillarsBadge")}
              title={t("securityPage.pillarsTitle")}
              subtitle={t("securityPage.pillarsSubtitle")}
            />
          </ScrollReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {securityPillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <ScrollReveal key={pillar.id} delay={i * 60}>
                  <article className="h-full rounded-2xl border border-krishi-mist/80 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
                      {t(pillar.titleKey)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
                      {t(pillar.descKey)}
                    </p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <LegalPageLayout
        titleKey="securityPage.detailsTitle"
        lastUpdated={SECURITY_LAST_UPDATED}
        sections={sections}
        variant="embedded"
      />

      <section className="px-4 pb-16 sm:px-6">
        <ScrollReveal className="mx-auto max-w-3xl rounded-2xl border border-krishi-mist bg-krishi-mist/30 p-8 text-center dark:border-krishi-dark-border dark:bg-krishi-dark-surface/50">
          <h2 className="text-2xl font-bold text-krishi-canopy dark:text-krishi-dark-text">
            {t("securityPage.ctaTitle")}
          </h2>
          <p className="mt-3 text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("securityPage.ctaSubtitle")}
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild className="gap-2 bg-krishi-canopy hover:bg-krishi-leaf">
              <Link href="/contact">
                {t("securityPage.ctaContact")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/privacy">{t("securityPage.ctaPrivacy")}</Link>
            </Button>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}

