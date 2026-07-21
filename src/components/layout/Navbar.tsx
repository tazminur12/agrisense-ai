"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Leaf, LogOut, User } from "lucide-react";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/hooks/useLanguage";
import {
  fetchCurrentProfile,
  type ApiUserProfile,
} from "@/lib/auth/profile";
import { logoutSession } from "@/lib/auth/logout";
import { isSupabaseConfigured } from "@/lib/platform-demo";
import { toast } from "sonner";

function getInitials(name: string | null | undefined, email?: string | null) {
  const source = name?.trim() || email?.trim() || "U";
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0]![0] ?? ""}${parts[1]![0] ?? ""}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function Navbar() {
  const router = useRouter();
  const { t } = useLanguage();
  const [profile, setProfile] = useState<ApiUserProfile | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!isSupabaseConfigured()) return;
      const data = await fetchCurrentProfile();
      if (!cancelled) setProfile(data);
    }

    void load();

    const onFocus = () => {
      void load();
    };
    window.addEventListener("focus", onFocus);

    return () => {
      cancelled = true;
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  async function handleLogout() {
    await logoutSession();
    toast.success(t("mobileNav.logoutSuccess"));
    router.push("/login");
  }

  const displayName = profile?.fullName?.trim() || profile?.email || t("common.profile");
  const initials = getInitials(profile?.fullName, profile?.email);

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-krishi-mist bg-krishi-rice/80 px-4 backdrop-blur-sm dark:border-krishi-dark-border dark:bg-krishi-dark-bg/80 md:px-6">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 rounded-lg md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2"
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
              <Avatar className="h-10 w-10 border border-krishi-mist dark:border-krishi-dark-border">
                {profile?.avatarUrl ? (
                  <AvatarImage
                    src={profile.avatarUrl}
                    alt={displayName}
                    className="object-cover"
                  />
                ) : null}
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <div className="flex items-center gap-3 py-1">
                <Avatar className="h-9 w-9 border border-krishi-mist dark:border-krishi-dark-border">
                  {profile?.avatarUrl ? (
                    <AvatarImage
                      src={profile.avatarUrl}
                      alt={displayName}
                      className="object-cover"
                    />
                  ) : null}
                  <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 space-y-0.5">
                  <p className="truncate text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                    {displayName}
                  </p>
                  {profile?.email ? (
                    <p className="truncate text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                      {profile.email}
                    </p>
                  ) : null}
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/profile" className="flex cursor-pointer items-center gap-2">
                <User className="h-4 w-4" />
                {t("common.profile")}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => void handleLogout()}
              className="cursor-pointer gap-2 text-krishi-danger focus:text-krishi-danger"
            >
              <LogOut className="h-4 w-4" />
              {t("common.logout")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
