"use client";

import Link from "next/link";
import Image from "next/image";
import { Leaf } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

interface AuthSplitLayoutProps {
  children: React.ReactNode;
}

export function AuthSplitLayout({ children }: AuthSplitLayoutProps) {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen">
      <div className="flex w-full flex-col justify-center px-6 py-10 sm:px-10 lg:w-1/2 lg:px-16 xl:px-20">
        {children}
      </div>

      <div className="relative hidden lg:block lg:w-1/2">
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
          className="absolute inset-0 bg-gradient-to-br from-krishi-canopy/80 via-krishi-canopy/60 to-krishi-leaf/40"
        />
        <div className="absolute inset-0 flex flex-col justify-end p-12">
          <p className="max-w-md text-2xl font-semibold leading-snug text-white">
            {t("brand.tagline")}
          </p>
        </div>
      </div>
    </div>
  );
}

export function AuthLogo() {
  const { t } = useLanguage();

  return (
    <Link
      href="/"
      className="mb-8 inline-flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy text-white">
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
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-krishi-rice px-3 text-krishi-ink/50 dark:bg-krishi-dark-bg dark:text-krishi-dark-text/50">
          {t("auth.orDivider")}
        </span>
      </div>
    </div>
  );
}
