"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Info,
  LayoutGrid,
  Leaf,
  ListOrdered,
  Mail,
  Menu,
  Newspaper,
  ShoppingBasket,
  Tag,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuthUser } from "@/hooks/useAuthUser";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

type NavLink = {
  href: string;
  labelKey: TranslationKey;
  icon: LucideIcon;
};

const navLinks: NavLink[] = [
  { href: "/features", labelKey: "publicNav.features", icon: LayoutGrid },
  { href: "/how-it-works", labelKey: "publicNav.howItWorks", icon: ListOrdered },
  { href: "/marketplace", labelKey: "publicNav.marketplace", icon: ShoppingBasket },
  { href: "/pricing", labelKey: "publicNav.pricing", icon: Tag },
  { href: "/about", labelKey: "publicNav.about", icon: Info },
  { href: "/blog", labelKey: "publicNav.blog", icon: Newspaper },
  { href: "/contact", labelKey: "publicNav.contact", icon: Mail },
];

function isNavActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLinks({
  className,
  linkClassName,
  onNavigate,
  variant = "desktop",
}: {
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
  variant?: "desktop" | "mobile";
}) {
  const { t } = useLanguage();
  const pathname = usePathname();

  return (
    <nav className={className} aria-label={t("publicNav.mainNav")}>
      {navLinks.map(({ href, labelKey, icon: Icon }) => {
        const active = isNavActive(pathname, href);

        if (variant === "mobile") {
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={cn(
                "flex min-h-[52px] items-center gap-3 rounded-xl border px-4 transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
                active
                  ? "border-krishi-canopy/30 bg-krishi-canopy/8 text-krishi-canopy dark:border-krishi-leaf/30 dark:bg-krishi-leaf/10 dark:text-krishi-sprout"
                  : "border-transparent text-krishi-ink/85 hover:border-krishi-mist hover:bg-krishi-mist/40 dark:text-krishi-dark-text/85 dark:hover:border-krishi-dark-border dark:hover:bg-krishi-dark-surface/60",
                linkClassName
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                  active
                    ? "bg-krishi-canopy text-white dark:bg-krishi-leaf"
                    : "bg-krishi-mist/70 text-krishi-ink/50 dark:bg-krishi-dark-border dark:text-krishi-dark-text/50"
                )}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-base font-medium">{t(labelKey)}</span>
            </Link>
          );
        }

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={cn(
              "relative px-1 py-2 text-sm font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-lg",
              active
                ? "text-krishi-canopy dark:text-krishi-sprout"
                : "text-krishi-ink/75 hover:text-krishi-canopy dark:text-krishi-dark-text/75 dark:hover:text-krishi-sprout",
              linkClassName
            )}
          >
            {t(labelKey)}
            <span
              aria-hidden
              className={cn(
                "absolute -bottom-0.5 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-krishi-leaf transition-all duration-300",
                active && "w-full"
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
}

export function PublicNavbar() {
  const { t } = useLanguage();
  const { isAuthenticated, loading: authLoading } = useAuthUser();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showLoggedIn = !authLoading && isAuthenticated;

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-krishi-canopy/20 bg-krishi-canopy text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium sm:text-sm">
          <Leaf className="hidden h-3.5 w-3.5 shrink-0 text-krishi-sprout sm:block" aria-hidden />
          <span>{t("publicNav.announcement")}</span>
          <Link
            href={showLoggedIn ? "/dashboard" : "/register"}
            className="inline-flex items-center gap-1 underline-offset-4 transition-colors hover:text-krishi-sprout hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-sprout focus-visible:ring-offset-2 focus-visible:ring-offset-krishi-canopy rounded-sm"
          >
            {showLoggedIn
              ? t("publicNav.announcementCtaLoggedIn")
              : t("publicNav.announcementCta")}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      <div
        className={cn(
          "relative overflow-hidden transition-all duration-300",
          scrolled
            ? "border-b border-krishi-mist/90 bg-white/90 shadow-[0_4px_24px_-8px_rgba(27,77,62,0.12)] backdrop-blur-lg dark:border-krishi-dark-border dark:bg-krishi-dark-bg/90"
            : "border-b border-krishi-mist/50 bg-krishi-rice/80 backdrop-blur-sm dark:border-krishi-dark-border/50 dark:bg-krishi-dark-bg/80"
        )}
      >
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0",
            scrolled
              ? "bg-linear-to-r from-krishi-canopy/[0.04] via-krishi-leaf/[0.06] to-krishi-sprout/[0.04] dark:from-krishi-canopy/10 dark:via-krishi-leaf/8 dark:to-krishi-canopy/10"
              : "bg-linear-to-r from-krishi-canopy/[0.07] via-krishi-leaf/10 to-krishi-sprout/[0.06] dark:from-krishi-canopy/15 dark:via-krishi-leaf/12 dark:to-krishi-sprout/8"
          )}
        />
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[4.25rem]">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy text-white shadow-sm transition-transform group-hover:scale-[1.02]">
              <Leaf className="h-5 w-5" />
            </div>
            <div className="hidden min-w-0 sm:block">
              <span className="block text-lg font-semibold leading-tight text-krishi-canopy dark:text-krishi-sprout">
                {t("brand.name")}
              </span>
              <span className="block text-[11px] font-medium leading-none text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {t("brand.taglineShort")}
              </span>
            </div>
            <span className="text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout sm:hidden">
              {t("brand.name")}
            </span>
          </Link>

          <NavLinks
            className="hidden items-center gap-5 2xl:gap-6 xl:flex"
            variant="desktop"
          />

          <div className="hidden items-center gap-2.5 lg:flex">
            <LanguageToggle />
            {authLoading ? (
              <div className="h-10 w-40 rounded-xl bg-krishi-mist/50 dark:bg-krishi-dark-border/50" />
            ) : showLoggedIn ? (
              <>
                <Button
                  variant="ghost"
                  asChild
                  className="text-krishi-ink/80 hover:text-krishi-canopy dark:text-krishi-dark-text/80"
                >
                  <Link href="/profile">{t("publicNav.myProfile")}</Link>
                </Button>
                <Button
                  asChild
                  className="gap-1.5 bg-krishi-canopy shadow-sm hover:bg-krishi-leaf dark:bg-krishi-leaf dark:hover:bg-krishi-sprout dark:hover:text-krishi-ink"
                >
                  <Link href="/dashboard">
                    {t("publicNav.goToDashboard")}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  asChild
                  className="text-krishi-ink/80 hover:text-krishi-canopy dark:text-krishi-dark-text/80"
                >
                  <Link href="/login">{t("nav.login")}</Link>
                </Button>
                <Button
                  asChild
                  className="gap-1.5 bg-krishi-canopy shadow-sm hover:bg-krishi-leaf dark:bg-krishi-leaf dark:hover:bg-krishi-sprout dark:hover:text-krishi-ink"
                >
                  <Link href="/register">
                    {t("common.getStarted")}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </>
            )}
          </div>

          <div className="flex items-center gap-1.5 lg:hidden">
            <LanguageToggle />
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 border-krishi-mist dark:border-krishi-dark-border"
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
                <div className="border-b border-krishi-mist bg-gradient-to-r from-krishi-canopy/8 to-krishi-sun/8 px-6 py-5 dark:border-krishi-dark-border dark:from-krishi-canopy/15 dark:to-krishi-sun/5">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy text-white">
                      <Leaf className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-lg font-semibold text-krishi-canopy dark:text-krishi-sprout">
                        {t("brand.name")}
                      </span>
                      <span className="block text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {t("brand.taglineShort")}
                      </span>
                    </div>
                  </Link>
                </div>

                <div className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6">
                  <div>
                    <p className="mb-3 px-1 text-xs font-semibold uppercase tracking-wider text-krishi-leaf dark:text-krishi-sprout">
                      {t("publicNav.explore")}
                    </p>
                    <NavLinks
                      className="flex flex-col gap-2"
                      variant="mobile"
                      onNavigate={() => setMobileOpen(false)}
                    />
                  </div>

                  <div className="mt-8 space-y-3 border-t border-krishi-mist pt-6 dark:border-krishi-dark-border">
                    <p className="px-1 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                      {showLoggedIn
                        ? t("publicNav.mobileCtaHintLoggedIn")
                        : t("publicNav.mobileCtaHint")}
                    </p>
                    {showLoggedIn ? (
                      <>
                        <Button variant="outline" asChild className="h-11 w-full">
                          <Link href="/profile" onClick={() => setMobileOpen(false)}>
                            {t("publicNav.myProfile")}
                          </Link>
                        </Button>
                        <Button asChild className="h-11 w-full gap-1.5 bg-krishi-canopy">
                          <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                            {t("publicNav.goToDashboard")}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button variant="outline" asChild className="h-11 w-full">
                          <Link href="/login" onClick={() => setMobileOpen(false)}>
                            {t("nav.login")}
                          </Link>
                        </Button>
                        <Button asChild className="h-11 w-full gap-1.5 bg-krishi-canopy">
                          <Link href="/register" onClick={() => setMobileOpen(false)}>
                            {t("common.getStarted")}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
