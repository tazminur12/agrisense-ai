"use client";

import Link from "next/link";
import { Leaf } from "lucide-react";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/hooks/useLanguage";

export function Navbar() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-krishi-mist bg-krishi-rice/80 px-4 backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-bg/80 md:px-6">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-lg"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-krishi-canopy text-white">
            <Leaf className="h-4 w-4" />
          </div>
          <span className="font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {t("brand.name")}
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        <NotificationBell />
        <LanguageToggle />
        <ThemeToggle />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="ml-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:focus-visible:ring-offset-krishi-dark-bg"
              aria-label={t("common.profile")}
            >
              <Avatar>
                <AvatarFallback>KA</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href="/settings">{t("common.profile")}</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>{t("common.logout")}</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
