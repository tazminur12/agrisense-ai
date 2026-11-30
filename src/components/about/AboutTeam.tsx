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
  const { lang, t } = useLanguage();

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-12 sm:mb-14">
          <LandingSectionHeader
            badge={t("aboutPage.teamBadge")}
            title={t("aboutPage.teamTitle")}
            subtitle={t("aboutPage.teamSubtitle")}
          />
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {aboutTeam.map(({ nameKey, roleKey, initials, image }, i) => (
            <ScrollReveal key={nameKey} delay={i * 60}>
              <article className="group">
                <div
                  className={cn(
                    "relative aspect-[4/5] overflow-hidden rounded-2xl",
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
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        sizes="(max-width: 640px) 100vw, 33vw"
                        priority={i === 0}
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(14,26,20,0.5)_100%)]"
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
                <div className="mt-4">
                  <h3
                    className={cn(
                      "text-lg font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text",
                      lang === "bn" ? "font-display-bn" : undefined
                    )}
                  >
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
