"use client";

import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Camera,
  MapPin,
  Pencil,
  Share2,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DashboardUserProfile } from "@/components/dashboard-profile/dashboard-profile-data";
import { roleTranslationKeys } from "@/lib/auth-schemas";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";

interface DashboardProfileHeroProps {
  profile: DashboardUserProfile;
}

export function DashboardProfileHero({ profile }: DashboardProfileHeroProps) {
  const { lang, t } = useLanguage();
  const displayName = lang === "bn" ? profile.nameBn : profile.nameEn;
  const location = lang === "bn" ? profile.locationBn : profile.locationEn;
  const initials = displayName.slice(0, 2);

  const memberSince =
    lang === "bn"
      ? `${formatNumber(profile.memberSinceYear, lang)} সাল থেকে সদস্য`
      : `${t("profile.memberSince")} ${profile.memberSinceYear}`;

  return (
    <section className="overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="relative h-36 sm:h-44 md:h-48">
        {profile.bannerUrl ? (
          <Image
            src={profile.bannerUrl}
            alt=""
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1152px) 100vw, 1152px"
          />
        ) : (
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(244,185,66,0.25)_0%,transparent_50%),linear-gradient(135deg,var(--krishi-canopy)_0%,var(--krishi-leaf)_55%,rgba(244,185,66,0.35)_100%)]"
          />
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-krishi-ink/50 via-krishi-ink/10 to-transparent"
        />

        <div className="absolute right-3 top-3 flex gap-2 sm:right-4 sm:top-4">
          <Button
            type="button"
            variant="secondary"
            size="icon"
            className="h-10 w-10 bg-white/90 backdrop-blur-sm dark:bg-krishi-dark-surface/90"
            aria-label={t("dashboardProfile.shareProfile")}
            onClick={() => {
              if (typeof navigator !== "undefined" && navigator.share) {
                void navigator.share({
                  title: displayName,
                  url: `${window.location.origin}/profile/${profile.id}`,
                });
              }
            }}
          >
            <Share2 className="h-4 w-4" />
          </Button>
          <Button
            asChild
            variant="secondary"
            size="sm"
            className="h-10 gap-2 bg-white/90 backdrop-blur-sm dark:bg-krishi-dark-surface/90"
          >
            <Link href="/settings">
              <Pencil className="h-4 w-4" />
              {t("dashboardProfile.editProfile")}
            </Link>
          </Button>
        </div>
      </div>

      <div className="relative px-4 pb-5 sm:px-6 sm:pb-6">
        <div className="-mt-12 flex flex-col gap-4 sm:-mt-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-end gap-4">
            <div className="relative">
              <Avatar className="h-24 w-24 border-4 border-white shadow-lg dark:border-krishi-dark-surface sm:h-28 sm:w-28">
                <AvatarImage src={profile.avatarUrl} alt={displayName} />
                <AvatarFallback className="bg-linear-to-br from-krishi-canopy to-krishi-leaf text-lg text-white">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <button
                type="button"
                className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border border-krishi-mist bg-white text-krishi-canopy shadow-sm transition-colors hover:bg-krishi-mist/50 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-sprout"
                aria-label={t("settings.changeAvatar")}
              >
                <Camera className="h-4 w-4" />
              </button>
            </div>

            <div className="min-w-0 pb-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  className={cn(
                    "text-xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-2xl",
                    lang === "bn" ? "font-display-bn" : "font-display-en"
                  )}
                >
                  {displayName}
                </h1>
                {profile.verified && (
                  <Badge variant="success" className="gap-1">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    {t("profile.verified")}
                  </Badge>
                )}
              </div>
              <Badge variant="secondary" className="mt-2">
                {t(roleTranslationKeys[profile.role])}
              </Badge>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
                <MapPin className="h-4 w-4 shrink-0 text-krishi-leaf" />
                <span className="truncate">{location}</span>
              </p>
              <p className="mt-1 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {memberSince}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 lg:justify-end">
            <Button asChild variant="outline" className="min-h-11">
              <Link href={`/profile/${profile.id}`}>
                {t("dashboardProfile.viewPublic")}
              </Link>
            </Button>
            <Button asChild className="min-h-11 bg-krishi-canopy hover:bg-krishi-leaf">
              <Link href="/settings">{t("dashboardProfile.manageAccount")}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
