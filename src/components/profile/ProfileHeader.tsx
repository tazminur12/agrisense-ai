"use client";

import Image from "next/image";
import {
  BadgeCheck,
  MapPin,
  MessageSquare,
  MoreHorizontal,
  Phone,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { PublicProfile } from "@/components/profile/profile-data";
import { roleTranslationKeys } from "@/lib/auth-schemas";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";

interface ProfileHeaderProps {
  profile: PublicProfile;
  onContact: () => void;
  onReport: () => void;
}

export function ProfileHeader({ profile, onContact, onReport }: ProfileHeaderProps) {
  const { lang, t } = useLanguage();
  const displayName = lang === "bn" ? profile.nameBn : profile.nameEn;
  const location = lang === "bn" ? profile.locationBn : profile.locationEn;
  const initials = displayName.slice(0, 2);

  const memberSince =
    lang === "bn"
      ? `${formatNumber(profile.memberSinceYear, lang)} সাল থেকে সদস্য`
      : `${t("profile.memberSince")} ${profile.memberSinceYear}`;

  return (
    <div className="relative">
      <div
        className={cn(
          "relative h-32 overflow-hidden rounded-xl sm:h-40 md:h-44",
          !profile.bannerUrl &&
            "bg-gradient-to-br from-krishi-canopy via-krishi-leaf to-krishi-sun/40"
        )}
      >
        {profile.bannerUrl && (
          <Image
            src={profile.bannerUrl}
            alt=""
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-krishi-ink/40 to-transparent"
          aria-hidden
        />

        <div className="absolute right-3 top-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="secondary"
                size="icon"
                className="h-9 w-9 bg-white/90 backdrop-blur-sm dark:bg-krishi-dark-surface/90"
                aria-label={t("profile.moreOptions")}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={onReport}
                className="text-krishi-danger focus:text-krishi-danger"
              >
                {t("profile.reportUser")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="relative px-4 pb-2 sm:px-6">
        <div className="-mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-4">
            <Avatar className="h-24 w-24 border-4 border-krishi-rice shadow-md dark:border-krishi-dark-bg sm:h-28 sm:w-28">
              <AvatarImage src={profile.avatarUrl} alt={displayName} />
              <AvatarFallback className="text-lg">{initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 pb-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text sm:text-2xl">
                  {displayName}
                </h1>
                {profile.verified && (
                  <Badge
                    variant="success"
                    className="gap-1"
                    title={t("profile.verified")}
                  >
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
                    {t("profile.verified")}
                  </Badge>
                )}
              </div>
              <Badge variant="secondary" className="mt-1.5">
                {t(roleTranslationKeys[profile.role])}
              </Badge>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
                <MapPin className="h-4 w-4 shrink-0 text-krishi-leaf" aria-hidden />
                <span className="truncate">{location}</span>
              </p>
              <p className="mt-1 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {memberSince}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 gap-2">
            <Button
              type="button"
              size="lg"
              className="min-h-[44px] flex-1 sm:flex-none"
              onClick={onContact}
            >
              <MessageSquare className="h-4 w-4" aria-hidden />
              {t("profile.contact")}
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="min-h-[44px]"
            >
              <a href={`tel:${profile.phone}`}>
                <Phone className="h-4 w-4" aria-hidden />
                <span className="sr-only sm:not-sr-only">{t("marketplace.callShort")}</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
