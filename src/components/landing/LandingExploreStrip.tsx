"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Microscope,
  Shield,
  ShoppingCart,
} from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

const exploreItems = [
  {
    icon: Microscope,
    titleKey: "landing.exploreDemoTitle" as const,
    descKey: "landing.exploreDemoDesc" as const,
    href: "/demo",
    accent: "from-krishi-canopy/10 to-krishi-leaf/15",
  },
  {
    icon: Calculator,
    titleKey: "landing.exploreRoiTitle" as const,
    descKey: "landing.exploreRoiDesc" as const,
    href: "/roi-calculator",
    accent: "from-krishi-sun/15 to-krishi-sprout/15",
  },
  {
    icon: ShoppingCart,
    titleKey: "landing.exploreMarketTitle" as const,
    descKey: "landing.exploreMarketDesc" as const,
    href: "/marketplace",
    accent: "from-krishi-leaf/15 to-krishi-sprout/15",
  },
  {
    icon: Shield,
    titleKey: "landing.exploreSecurityTitle" as const,
    descKey: "landing.exploreSecurityDesc" as const,
    href: "/security",
    accent: "from-krishi-canopy/10 to-krishi-sun/10",
  },
];

export function LandingExploreStrip() {
  const { t } = useLanguage();

  return (
    <section className="border-y border-krishi-mist/80 bg-krishi-rice px-4 py-16 dark:border-krishi-dark-border dark:bg-krishi-dark-bg sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-12">
          <LandingSectionHeader
            badge={t("landing.exploreBadge")}
            title={t("landing.exploreTitle")}
            subtitle={t("landing.exploreSubtitle")}
          />
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {exploreItems.map(({ icon: Icon, titleKey, descKey, href, accent }, i) => (
            <ScrollReveal key={titleKey} delay={i * 70}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-2xl border border-krishi-mist/80 bg-white p-5 transition-all hover:-translate-y-1 hover:border-krishi-leaf/35 hover:shadow-xl hover:shadow-krishi-canopy/10 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:hover:shadow-krishi-leaf/5"
              >
                <div
                  className={cn(
                    "mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br text-krishi-canopy dark:text-krishi-sprout",
                    accent
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {t(titleKey)}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                  {t(descKey)}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-krishi-leaf transition-colors group-hover:text-krishi-canopy dark:text-krishi-sprout">
                  {t("landing.exploreCta")}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
