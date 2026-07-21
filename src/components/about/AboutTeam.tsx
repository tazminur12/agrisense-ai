"use client";

import Image from "next/image";
import { aboutTeam } from "@/components/about/about-data";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

const AVATAR_GRADIENTS = [
  "from-krishi-canopy via-krishi-leaf to-krishi-sprout",
  "from-krishi-soil via-krishi-canopy to-krishi-leaf",
  "from-krishi-leaf via-krishi-sun/80 to-krishi-sprout",
];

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

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {aboutTeam.map(({ nameKey, roleKey, initials, image }, i) => (
            <ScrollReveal key={nameKey} delay={i * 60}>
              <article className="group overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                <div
                  className={cn(
                    "relative aspect-4/3 overflow-hidden sm:aspect-square",
                    !image &&
                      cn(
                        "flex items-center justify-center bg-linear-to-br",
                        AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length]
                      )
                  )}
                >
                  {image ? (
                    <>
                      <Image
                        src={image}
                        alt={t(nameKey)}
                        fill
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        sizes="(max-width: 640px) 100vw, 33vw"
                        priority={i === 0}
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-linear-to-t from-krishi-canopy/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </>
                  ) : (
                    <>
                      <span className="font-data text-5xl font-bold tracking-tight text-white/95 sm:text-6xl">
                        {initials}
                      </span>
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18)_0%,transparent_50%)]"
                      />
                    </>
                  )}
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-krishi-ink dark:text-krishi-dark-text">
                    {t(nameKey)}
                  </h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-krishi-leaf dark:text-krishi-sprout">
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
