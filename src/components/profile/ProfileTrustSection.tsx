"use client";

import { StarRating } from "@/components/marketplace/StarRating";
import type { PublicProfile } from "@/components/profile/profile-data";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";

interface ProfileTrustSectionProps {
  profile: PublicProfile;
}

export function ProfileTrustSection({ profile }: ProfileTrustSectionProps) {
  const { lang, t } = useLanguage();
  const total = profile.ratingDistribution.reduce((s, d) => s + d.count, 0) || 1;

  return (
    <div className="rounded-xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <p className="font-mono text-4xl font-bold text-krishi-canopy dark:text-krishi-sprout">
            {formatNumber(profile.rating, lang)}
          </p>
          <div>
            <StarRating rating={profile.rating} className="scale-110" />
            <p className="mt-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {formatNumber(profile.reviewCount, lang)} {t("profile.reviews")}
            </p>
          </div>
        </div>

        {profile.ratingDistribution.length > 0 && (
          <div className="w-full max-w-xs space-y-1.5">
            {[5, 4, 3, 2, 1].map((stars) => {
              const row = profile.ratingDistribution.find((d) => d.stars === stars);
              const count = row?.count ?? 0;
              const pct = Math.round((count / total) * 100);

              return (
                <div key={stars} className="flex items-center gap-2 text-xs">
                  <span className="w-3 font-mono text-krishi-ink/60 dark:text-krishi-dark-text/60">
                    {formatNumber(stars, lang)}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-krishi-mist dark:bg-krishi-dark-border">
                    <div
                      className="h-full rounded-full bg-krishi-sun transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-6 text-right font-mono text-krishi-ink/50 dark:text-krishi-dark-text/50">
                    {formatNumber(count, lang)}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
