"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PublicProfileView } from "@/components/profile/PublicProfileView";
import { profileFromSellerId } from "@/components/profile/profile-data";
import { useLanguage } from "@/hooks/useLanguage";

interface ProfilePageProps {
  params: Promise<{ userId: string }>;
}

export default function ProfilePage({ params }: ProfilePageProps) {
  const { userId } = use(params);
  const { t } = useLanguage();
  const profile = profileFromSellerId(userId);

  if (!profile) {
    return (
      <div className="py-16 text-center">
        <p className="text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {t("profile.notFound")}
        </p>
        <Link
          href="/marketplace"
          className="mt-4 inline-flex items-center gap-2 text-krishi-leaf hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("profile.backToMarketplace")}
        </Link>
      </div>
    );
  }

  return <PublicProfileView profile={profile} />;
}
