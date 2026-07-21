"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Sprout, TrendingUp } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { caseStudies } from "@/components/case-studies/case-studies-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

export function CaseStudiesPageContent() {
  const { t } = useLanguage();

  return (
    <main className="flex flex-1 flex-col">
      <section className="relative overflow-hidden px-4 pb-8 pt-10 sm:px-6 sm:pb-12 sm:pt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(63,140,95,0.12)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(244,185,66,0.12)_0%,transparent_45%)]"
        />
        <div className="relative mx-auto max-w-7xl text-center">
          <ScrollReveal>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-krishi-leaf backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/70 dark:text-krishi-sprout">
              <TrendingUp className="h-3.5 w-3.5" />
              {t("caseStudiesPage.heroBadge")}
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl">
              {t("caseStudiesPage.title")}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
              {t("caseStudiesPage.subtitle")}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-7xl space-y-16">
          {caseStudies.map((study, index) => (
            <ScrollReveal key={study.id} delay={index * 80}>
              <article className="overflow-hidden rounded-3xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                <div className="grid lg:grid-cols-2">
                  <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
                    <Image
                      src={study.image}
                      alt={t(study.titleKey)}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-krishi-canopy/50 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                      <Badge className="gap-1.5 bg-white/90 text-krishi-canopy hover:bg-white/90">
                        <Sprout className="h-3.5 w-3.5" />
                        {t(study.cropKey)}
                      </Badge>
                      <Badge variant="outline" className="gap-1.5 border-white/40 bg-black/20 text-white">
                        <MapPin className="h-3.5 w-3.5" />
                        {t(study.locationKey)}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                    <h2 className="text-2xl font-bold text-krishi-ink dark:text-krishi-dark-text sm:text-3xl">
                      {t(study.titleKey)}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
                      {t(study.summaryKey)}
                    </p>

                    <div className="mt-6 space-y-4">
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
                          {t("caseStudiesPage.challengeLabel")}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                          {t(study.challengeKey)}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
                          {t("caseStudiesPage.solutionLabel")}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                          {t(study.solutionKey)}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
                          {t("caseStudiesPage.outcomeLabel")}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                          {t(study.outcomeKey)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 grid gap-3 sm:grid-cols-3">
                      {study.metrics.map((metric) => (
                        <div
                          key={metric.labelKey}
                          className="rounded-xl border border-krishi-mist bg-krishi-mist/30 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40"
                        >
                          <p className="text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
                            {t(metric.labelKey)}
                          </p>
                          <div className="mt-2 flex items-end justify-between gap-2">
                            <div>
                              <p className="text-xs text-krishi-ink/50 line-through dark:text-krishi-dark-text/50">
                                {t(metric.beforeKey)}
                              </p>
                              <p className="font-data text-lg font-bold text-krishi-canopy dark:text-krishi-sprout">
                                {t(metric.afterKey)}
                              </p>
                            </div>
                            <span className="rounded-full bg-krishi-sprout/20 px-2 py-0.5 text-xs font-semibold text-krishi-canopy dark:text-krishi-sprout">
                              {t(metric.improvementKey)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <footer className="mt-8 flex items-center justify-between border-t border-krishi-mist pt-6 dark:border-krishi-dark-border">
                      <div>
                        <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                          {t(study.farmerNameKey)}
                        </p>
                        <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                          {t(study.farmerRoleKey)}
                        </p>
                      </div>
                    </footer>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="bg-linear-to-b from-krishi-mist/40 to-transparent px-4 py-16 dark:from-krishi-dark-surface/40 sm:px-6 sm:py-20">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-krishi-canopy dark:text-krishi-dark-text">
            {t("caseStudiesPage.ctaTitle")}
          </h2>
          <p className="mt-4 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("caseStudiesPage.ctaSubtitle")}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild className="gap-2 bg-krishi-canopy hover:bg-krishi-leaf">
              <Link href="/register">
                {t("caseStudiesPage.ctaPrimary")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/demo">{t("caseStudiesPage.ctaSecondary")}</Link>
            </Button>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}
