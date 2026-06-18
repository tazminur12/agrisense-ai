"use client";

import Image from "next/image";
import { aboutTeam } from "@/components/about/about-data";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { useLanguage } from "@/hooks/useLanguage";

export function AboutTeam() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-krishi-mist/80 bg-krishi-mist/15 px-4 py-16 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-12">
          <LandingSectionHeader
            badge={t("aboutPage.teamBadge")}
            title={t("aboutPage.teamTitle")}
            subtitle={t("aboutPage.teamSubtitle")}
          />
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {aboutTeam.map(({ nameKey, roleKey, image, initials }, i) => (
            <ScrollReveal key={nameKey} delay={i * 60}>
              <article className="group overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                <div className="relative aspect-[4/5] overflow-hidden sm:aspect-square">
                  <Image
                    src={image}
                    alt={t(nameKey)}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-krishi-canopy/50 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </div>
                <div className="p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-krishi-canopy text-xs font-bold text-white dark:bg-krishi-leaf dark:text-krishi-dark-bg">
                    {initials}
                  </div>
                  <h3 className="mt-3 font-bold text-krishi-ink dark:text-krishi-dark-text">
                    {t(nameKey)}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-krishi-leaf dark:text-krishi-sprout">
                    {t(roleKey)}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
