"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { detailedFeatures } from "@/components/features/features-data";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export function FeatureDetailSections() {
  const { t } = useLanguage();

  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl space-y-24">
        {detailedFeatures.map(
          (
            { id, icon: Icon, titleKey, longDescKey, bulletKeys, image },
            i
          ) => {
            const reversed = i % 2 === 1;

            return (
              <ScrollReveal key={id} delay={80}>
                <div
                  className={cn(
                    "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
                    reversed && "lg:[direction:rtl]"
                  )}
                >
                  <div className={cn("lg:[direction:ltr]", reversed && "lg:order-2")}>
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-3xl">
                      {t(titleKey)}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
                      {t(longDescKey)}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {bulletKeys.map((key) => (
                        <li
                          key={key}
                          className="flex items-start gap-3 text-sm text-krishi-ink/80 dark:text-krishi-dark-text/80"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf" />
                          {t(key)}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={cn(
                      "relative aspect-[4/3] overflow-hidden rounded-2xl border border-krishi-mist shadow-lg dark:border-krishi-dark-border lg:[direction:ltr]",
                      reversed && "lg:order-1"
                    )}
                  >
                    <Image
                      src={image}
                      alt={t(titleKey)}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-krishi-canopy/40 to-transparent"
                    />
                  </div>
                </div>
              </ScrollReveal>
            );
          }
        )}
      </div>
    </section>
  );
}
