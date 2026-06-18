"use client";

import Image from "next/image";
import { aboutTeam } from "@/components/about/about-data";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLanguage } from "@/hooks/useLanguage";

export function AboutTeam() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-krishi-mist bg-krishi-mist/20 px-4 py-16 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text">
            {t("aboutPage.teamTitle")}
          </h2>
          <p className="mt-4 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("aboutPage.teamSubtitle")}
          </p>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aboutTeam.map(({ nameKey, roleKey, image, initials }, i) => (
            <ScrollReveal key={nameKey} delay={i * 60}>
              <article className="overflow-hidden rounded-xl border border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                <div className="relative aspect-square">
                  <Image
                    src={image}
                    alt={t(nameKey)}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={image} alt="" />
                      <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                        {t(nameKey)}
                      </h3>
                      <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {t(roleKey)}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
