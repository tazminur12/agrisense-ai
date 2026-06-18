"use client";

import Link from "next/link";
import { Leaf } from "lucide-react";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { useLanguage } from "@/hooks/useLanguage";

interface ErrorPageShellProps {
  illustration: React.ReactNode;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
  code?: string;
}

export function ErrorPageShell({
  illustration,
  title,
  subtitle,
  children,
  code,
}: ErrorPageShellProps) {
  const { t } = useLanguage();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-12 pb-[max(3rem,env(safe-area-inset-bottom))]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-krishi-sun/15 via-krishi-rice to-krishi-rice dark:from-krishi-canopy/25 dark:via-krishi-dark-bg dark:to-krishi-dark-bg"
      />

      <header className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg text-krishi-canopy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:text-krishi-sprout dark:focus-visible:ring-offset-krishi-dark-bg"
        >
          <Leaf className="h-6 w-6" aria-hidden />
          <span className="font-semibold">{t("brand.name")}</span>
        </Link>
        <LanguageToggle />
      </header>

      <main className="relative mx-auto flex w-full max-w-md flex-col items-center text-center">
        <div className="mb-8 w-full max-w-[200px] sm:max-w-[240px]">{illustration}</div>

        <h1 className="text-2xl font-bold tracking-tight text-krishi-ink sm:text-3xl dark:text-krishi-dark-text">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {subtitle}
        </p>

        {children ? <div className="mt-8 flex w-full flex-col items-center gap-3">{children}</div> : null}

        {code ? (
          <p className="mt-10 font-mono text-xs text-krishi-ink/35 dark:text-krishi-dark-text/35">
            {code}
          </p>
        ) : null}
      </main>
    </div>
  );
}
