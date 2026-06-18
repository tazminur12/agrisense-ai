"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProfileAboutTab } from "@/components/profile/ProfileAboutTab";
import {
  ProfileContactDialog,
  ProfileReportDialog,
} from "@/components/profile/ProfileDialogs";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ProfileListingsTab } from "@/components/profile/ProfileListingsTab";
import { ProfileReviewsTab } from "@/components/profile/ProfileReviewsTab";
import { ProfileTrustSection } from "@/components/profile/ProfileTrustSection";
import {
  getListingsForUser,
  getReviewsForUser,
  type PublicProfile,
} from "@/components/profile/profile-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";

interface PublicProfileViewProps {
  profile: PublicProfile;
}

export function PublicProfileView({ profile }: PublicProfileViewProps) {
  const { lang, t } = useLanguage();
  const [contactOpen, setContactOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  const listings = getListingsForUser(profile.id);
  const reviews = getReviewsForUser(profile.id);
  const displayName = lang === "bn" ? profile.nameBn : profile.nameEn;
  const showListings = profile.role !== "expert" && profile.role !== "buyer";

  return (
    <div className="space-y-6">
      <Link
        href="/marketplace"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm text-krishi-leaf hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {t("profile.backToMarketplace")}
      </Link>

      <ProfileHeader
        profile={profile}
        onContact={() => setContactOpen(true)}
        onReport={() => setReportOpen(true)}
      />

      <ProfileTrustSection profile={profile} />

      <Tabs defaultValue={showListings ? "listings" : "about"} className="space-y-4">
        <TabsList className="w-full">
          {showListings && (
            <TabsTrigger value="listings" className="flex-1">
              {t("profile.tabListings")}
              {listings.length > 0 && (
                <span className="ml-1.5 font-mono text-xs opacity-70">
                  ({formatNumber(listings.length, lang)})
                </span>
              )}
            </TabsTrigger>
          )}
          <TabsTrigger value="about" className="flex-1">
            {t("profile.tabAbout")}
          </TabsTrigger>
          <TabsTrigger value="reviews" className="flex-1">
            {t("profile.tabReviews")}
          </TabsTrigger>
        </TabsList>

        {showListings && (
          <TabsContent value="listings">
            <ProfileListingsTab listings={listings} />
          </TabsContent>
        )}

        <TabsContent value="about">
          <ProfileAboutTab profile={profile} />
        </TabsContent>

        <TabsContent value="reviews">
          <ProfileReviewsTab reviews={reviews} />
        </TabsContent>
      </Tabs>

      <ProfileContactDialog
        profile={profile}
        open={contactOpen}
        onOpenChange={setContactOpen}
      />

      <ProfileReportDialog
        open={reportOpen}
        onOpenChange={setReportOpen}
        userName={displayName}
      />
    </div>
  );
}
