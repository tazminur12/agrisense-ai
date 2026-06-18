"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Shield } from "lucide-react";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useLanguage } from "@/hooks/useLanguage";

export function AdminNavbar() {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-krishi-mist bg-krishi-rice/80 px-4 backdrop-blur-sm dark:border-krishi-mist dark:border-krishi-dark-border dark:bg-krishi-rice dark:bg-krishi-dark-bg/80 md:px-6">
      <div className="flex items-center gap-3">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label={t("common.openMenu")}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0" closeLabel={t("common.closeMenu")}>
            <AdminSidebar onNavigate={() => setMobileOpen(false)} className="w-full border-0" />
          </SheetContent>
        </Sheet>

        <Link
          href="/admin"
          className="flex items-center gap-2 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-lg dark:focus-visible:ring-offset-krishi-dark-bg"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-krishi-canopy text-white">
            <Shield className="h-4 w-4" />
          </div>
          <span className="font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {t("admin.panelTitle")}
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        <Link
          href="/dashboard"
          className="hidden text-sm text-krishi-leaf hover:underline sm:inline"
        >
          {t("admin.backToApp")}
        </Link>
        <LanguageToggle />
        <ThemeToggle />
        <Avatar className="ml-1">
          <AvatarFallback className="bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
            SA
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
