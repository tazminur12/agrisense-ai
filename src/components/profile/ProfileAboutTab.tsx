"use client";

import { Sprout } from "lucide-react";
import type { PublicProfile } from "@/components/profile/profile-data";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";

interface ProfileAboutTabProps {
  profile: PublicProfile;
}

export function ProfileAboutTab({ profile }: ProfileAboutTabProps) {
  const { lang, t } = useLanguage();
  const bio = lang === "bn" ? profile.bioBn : profile.bioEn;

  return (
    <div className="space-y-6">
      {bio ? (
        <div>
          <h3 className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {t("profile.aboutBio")}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
            {bio}
          </p>
        </div>
      ) : (
        <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {t("profile.noBio")}
        </p>
      )}

      {profile.farmCount > 0 && (
        <div className="flex items-start gap-3 rounded-xl border border-krishi-mist bg-krishi-mist/30 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/50">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
            <Sprout className="h-5 w-5 text-krishi-canopy dark:text-krishi-sprout" aria-hidden />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
              {t("profile.farmsSummary")}
            </h3>
            <p className="mt-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
              {lang === "bn"
                ? `${formatNumber(profile.farmCount, lang)}টি খামার পরিচালনা করেন`
                : profile.farmCount === 1
                  ? `Manages ${profile.farmCount} farm`
                  : `Manages ${profile.farmCount} farms`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
