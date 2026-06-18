"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Leaf, Menu } from "lucide-react";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const navLinks: { href: string; labelKey: TranslationKey }[] = [
  { href: "/features", labelKey: "publicNav.features" },
  { href: "/how-it-works", labelKey: "publicNav.howItWorks" },
  { href: "/marketplace", labelKey: "publicNav.marketplace" },
  { href: "/pricing", labelKey: "publicNav.pricing" },
  { href: "/#contact", labelKey: "publicNav.contact" },
];

function NavLinks({
  className,
  linkClassName,
  onNavigate,
}: {
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
}) {
  const { t } = useLanguage();

  return (
    <nav className={className}>
      {navLinks.map(({ href, labelKey }) => (
        <Link
          key={href}
          href={href}
          onClick={onNavigate}
          className={cn(
            "font-medium text-krishi-ink/80 transition-colors hover:text-krishi-canopy",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-lg",
            "dark:text-krishi-dark-text/80 dark:hover:text-krishi-sprout",
            linkClassName ?? "text-sm"
          )}
        >
          {t(labelKey)}
        </Link>
      ))}
    </nav>
  );
}

export function PublicNavbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-krishi-mist/80 bg-white/90 shadow-sm backdrop-blur-md dark:border-krishi-dark-border dark:bg-krishi-dark-bg/90"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-krishi-canopy text-white">
            <Leaf className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {t("brand.name")}
          </span>
        </Link>

        {/* Center nav — desktop */}
        <NavLinks className="hidden items-center gap-8 lg:flex" />

        {/* Right actions — desktop */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle />
          <Button variant="ghost" asChild>
            <Link href="/login">{t("nav.login")}</Link>
          </Button>
          <Button asChild>
            <Link href="/register">{t("common.getStarted")}</Link>
          </Button>
        </div>

        {/* Mobile menu */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageToggle />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("common.openMenu")}
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="full"
              className="flex flex-col bg-krishi-rice p-0 dark:bg-krishi-dark-bg"
              closeLabel={t("common.closeMenu")}
            >
              <div className="flex items-center justify-between border-b border-krishi-mist px-6 py-4 dark:border-krishi-dark-border">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-krishi-canopy text-white">
                    <Leaf className="h-5 w-5" />
                  </div>
                  <span className="text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
                    {t("brand.name")}
                  </span>
                </Link>
              </div>

              <div className="flex flex-1 flex-col justify-between px-6 py-8">
                <NavLinks
                  className="flex flex-col gap-2"
                  linkClassName="min-h-[44px] text-lg flex items-center"
                  onNavigate={() => setMobileOpen(false)}
                />

                <div className="mt-10 flex flex-col gap-3">
                  <Button variant="outline" asChild className="w-full">
                    <Link href="/login" onClick={() => setMobileOpen(false)}>
                      {t("nav.login")}
                    </Link>
                  </Button>
                  <Button asChild className="w-full">
                    <Link href="/register" onClick={() => setMobileOpen(false)}>
                      {t("common.getStarted")}
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
