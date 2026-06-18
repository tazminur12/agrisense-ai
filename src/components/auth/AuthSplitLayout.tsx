"use client";

import Link from "next/link";
import Image from "next/image";
import {
  CloudSun,
  Leaf,
  ScanLine,
  ShoppingBasket,
  Sprout,
} from "lucide-react";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

type AuthVariant = "login" | "register" | "forgot";

interface AuthSplitLayoutProps {
  children: React.ReactNode;
  variant?: AuthVariant;
}

function getHeroSubtitle(
  variant: AuthVariant,
  t: ReturnType<typeof useLanguage>["t"]
) {
  switch (variant) {
    case "register":
      return t("auth.registerSubtitle");
    case "forgot":
      return t("auth.forgotSubtitle");
    default:
      return t("auth.loginSubtitle");
  }
}

export function AuthSplitLayout({
  children,
  variant = "login",
}: AuthSplitLayoutProps) {
  const { t } = useLanguage();

  const features = [
    { icon: ScanLine, label: t("auth.featureDisease") },
    { icon: CloudSun, label: t("auth.featureWeather") },
    { icon: ShoppingBasket, label: t("auth.featureMarket") },
  ];

  return (
    <div className="relative min-h-screen bg-krishi-rice dark:bg-krishi-dark-bg">
      {/* Soft sunrise gradient on form side */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(244,185,66,0.12)_0%,_transparent_50%),radial-gradient(ellipse_at_bottom_right,_rgba(63,140,95,0.08)_0%,_transparent_45%)] dark:bg-[radial-gradient(ellipse_at_top_left,_rgba(244,185,66,0.06)_0%,_transparent_50%)]"
      />

      <div className="relative flex min-h-screen flex-col lg:flex-row">
        {/* Form panel */}
        <div className="flex w-full flex-1 flex-col lg:w-[52%] xl:w-1/2">
          <header className="flex items-center justify-between px-6 py-5 sm:px-10 lg:px-12 xl:px-16">
            <AuthLogo compact />
            <LanguageToggle />
          </header>

          {/* Mobile hero strip */}
          <div className="mx-6 mb-2 rounded-xl border border-krishi-mist/80 bg-gradient-to-r from-krishi-canopy/8 to-krishi-sun/8 px-4 py-3 dark:border-krishi-dark-border dark:from-krishi-canopy/15 dark:to-krishi-sun/5 lg:hidden">
            <p className="text-sm font-medium text-krishi-canopy dark:text-krishi-sprout">
              {t("brand.tagline")}
            </p>
          </div>

          <div className="flex flex-1 flex-col justify-center px-6 pb-10 pt-2 sm:px-10 lg:px-12 lg:pb-16 xl:px-16">
            {children}
          </div>
        </div>

        {/* Hero panel — desktop */}
        <div className="relative hidden lg:block lg:w-[48%] xl:w-1/2">
          <Image
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80"
            alt={t("auth.authImageAlt")}
            fill
            className="object-cover"
            priority
            sizes="50vw"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-br from-krishi-canopy/85 via-krishi-canopy/70 to-krishi-leaf/50"
          />

          <div className="absolute inset-0 flex flex-col justify-between p-10 xl:p-14">
            <div className="flex justify-end">
              <LanguageToggle variant="onDark" />
            </div>

            <div className="max-w-lg">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
                <Sprout className="h-4 w-4 text-krishi-sprout" />
                {t("auth.heroBadge")}
              </div>

              <p className="text-3xl font-semibold leading-snug tracking-tight text-white xl:text-4xl">
                {t("brand.tagline")}
              </p>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                {getHeroSubtitle(variant, t)}
              </p>

              <ul className="mt-8 space-y-3">
                {features.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 text-sm font-medium text-white/90"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm">
                      <Icon className="h-4 w-4 text-krishi-sprout" />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-sm text-white/50">
              {t("auth.heroFooter")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface AuthLogoProps {
  compact?: boolean;
}

export function AuthLogo({ compact }: AuthLogoProps) {
  const { t } = useLanguage();

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
        !compact && "mb-8"
      )}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy text-white shadow-sm">
        <Leaf className="h-5 w-5" />
      </div>
      <span className="text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
        {t("brand.name")}
      </span>
    </Link>
  );
}

export function AuthDivider() {
  const { t } = useLanguage();

  return (
    <div className="relative my-6">
      <div className="absolute inset-0 flex items-center">
        <span className="w-full border-t border-krishi-mist dark:border-krishi-dark-border" />
      </div>
      <div className="relative flex justify-center text-xs uppercase tracking-wider">
        <span className="bg-white/80 px-3 text-krishi-ink/45 backdrop-blur-sm dark:bg-krishi-dark-surface/80 dark:text-krishi-dark-text/45">
          {t("auth.orDivider")}
        </span>
      </div>
    </div>
  );
}
