"use client";

import Link from "next/link";
import { Clock3 } from "lucide-react";
import { ProfileAboutTab } from "@/components/profile/ProfileAboutTab";
import { ProfileListingsTab } from "@/components/profile/ProfileListingsTab";
import {
  getListingsForUser,
  getReviewsForUser,
  type PublicProfile,
} from "@/components/profile/profile-data";
import {
  mockDashboardActivity,
  type DashboardProfileActivity,
  type DashboardUserProfile,
} from "@/components/dashboard-profile/dashboard-profile-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProfileReviewsTab } from "@/components/profile/ProfileReviewsTab";
import { useLanguage } from "@/hooks/useLanguage";
import { formatLogTimestamp, formatNumber } from "@/lib/format-date";

interface DashboardProfileTabsProps {
  profile: DashboardUserProfile;
}

function toPublicProfile(profile: DashboardUserProfile): PublicProfile {
  return {
    id: profile.id,
    nameBn: profile.nameBn,
    nameEn: profile.nameEn,
    role: profile.role,
    locationBn: profile.locationBn,
    locationEn: profile.locationEn,
    avatarUrl: profile.avatarUrl ?? "",
    bannerUrl: profile.bannerUrl,
    phone: profile.phone,
    memberSinceYear: profile.memberSinceYear,
    verified: profile.verified,
    rating: profile.stats.rating,
    reviewCount: profile.stats.reviewCount,
    ratingDistribution: [],
    bioBn: profile.bioBn,
    bioEn: profile.bioEn,
    farmCount: profile.stats.farms,
  };
}

export function DashboardProfileTabs({ profile }: DashboardProfileTabsProps) {
  const { lang, t } = useLanguage();
  const publicProfile = toPublicProfile(profile);
  const listings = getListingsForUser(profile.id);
  const reviews = getReviewsForUser(profile.id);
  const showListings = profile.role !== "buyer" && profile.role !== "expert";

  return (
    <Tabs defaultValue="overview" className="space-y-4">
      <TabsList className="grid h-auto w-full grid-cols-2 gap-1 sm:grid-cols-4">
        <TabsTrigger value="overview" className="min-h-11">
          {t("dashboardProfile.tabOverview")}
        </TabsTrigger>
        {showListings && (
          <TabsTrigger value="listings" className="min-h-11">
            {t("profile.tabListings")}
            {listings.length > 0 && (
              <span className="ml-1 font-data text-xs opacity-70">
                ({formatNumber(listings.length, lang)})
              </span>
            )}
          </TabsTrigger>
        )}
        <TabsTrigger value="reviews" className="min-h-11">
          {t("profile.tabReviews")}
        </TabsTrigger>
        <TabsTrigger value="activity" className="min-h-11">
          {t("dashboardProfile.tabActivity")}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="space-y-4">
        <ProfileAboutTab profile={publicProfile} />
        <ActivityPreview activities={mockDashboardActivity.slice(0, 3)} />
      </TabsContent>

      {showListings && (
        <TabsContent value="listings">
          <ProfileListingsTab listings={listings} />
        </TabsContent>
      )}

      <TabsContent value="reviews">
        <ProfileReviewsTab reviews={reviews} />
      </TabsContent>

      <TabsContent value="activity">
        <ActivityTimeline activities={mockDashboardActivity} />
      </TabsContent>
    </Tabs>
  );
}

function ActivityPreview({
  activities,
}: {
  activities: DashboardProfileActivity[];
}) {
  const { lang, t } = useLanguage();

  return (
    <Card className="rounded-2xl border-krishi-mist/80 shadow-sm dark:border-krishi-dark-border">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base">{t("dashboardProfile.recentActivity")}</CardTitle>
        <Link
          href="#activity"
          className="text-sm font-medium text-krishi-leaf hover:underline dark:text-krishi-sprout"
        >
          {t("dashboardProfile.viewAll")}
        </Link>
      </CardHeader>
      <CardContent className="space-y-3 p-5 pt-0">
        {activities.map((item) => (
          <ActivityRow key={item.id} item={item} lang={lang} />
        ))}
      </CardContent>
    </Card>
  );
}

function ActivityTimeline({
  activities,
}: {
  activities: DashboardProfileActivity[];
}) {
  const { lang, t } = useLanguage();

  return (
    <Card id="activity" className="rounded-2xl border-krishi-mist/80 shadow-sm dark:border-krishi-dark-border">
      <CardHeader>
        <CardTitle className="text-base">{t("dashboardProfile.tabActivity")}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-0 p-5 pt-0">
        {activities.map((item, index) => (
          <div key={item.id} className="relative flex gap-4 pb-6 last:pb-0">
            {index < activities.length - 1 && (
              <span
                aria-hidden
                className="absolute left-[15px] top-8 h-[calc(100%-12px)] w-px bg-krishi-mist dark:bg-krishi-dark-border"
              />
            )}
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
              <Clock3 className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {t(item.titleKey)}
              </p>
              <p className="mt-1 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                {lang === "bn" ? item.detailBn : item.detailEn}
              </p>
              <p className="mt-1 text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {formatLogTimestamp(item.timestamp, lang)}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function ActivityRow({
  item,
  lang,
}: {
  item: DashboardProfileActivity;
  lang: "bn" | "en";
}) {
  const { t } = useLanguage();

  return (
    <div className="flex items-start gap-3 rounded-xl border border-krishi-mist/70 bg-krishi-rice/50 px-3 py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-krishi-canopy/10 text-krishi-canopy dark:text-krishi-sprout">
        <Clock3 className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
          {t(item.titleKey)}
        </p>
        <p className="mt-0.5 truncate text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {lang === "bn" ? item.detailBn : item.detailEn}
        </p>
      </div>
    </div>
  );
}
