"use client";

import Image from "next/image";
import { Award, Mail, MapPin, Phone } from "lucide-react";
import { mockOfficerProfile } from "@/components/officer/officer-data";
import { OfficerPageHeader } from "@/components/officer/OfficerShared";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/hooks/useLanguage";

export function OfficerProfilePage() {
  const { t, lang } = useLanguage();
  const profile = mockOfficerProfile;

  return (
    <div className="space-y-6">
      <OfficerPageHeader title={t("officer.navProfile")} />

      <div className="rounded-xl border border-krishi-mist bg-white p-6 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="relative mx-auto h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-krishi-soil/20 sm:mx-0">
            {profile.photoUrl ? (
              <Image
                src={profile.photoUrl}
                alt={profile.fullName}
                fill
                className="object-cover"
                sizes="112px"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-krishi-soil/10 text-2xl font-semibold text-krishi-soil">
                {profile.fullName.slice(0, 2)}
              </div>
            )}
          </div>

          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-2xl font-bold text-krishi-ink dark:text-krishi-dark-text">
              {profile.fullName}
            </h2>
            <p className="mt-1 text-krishi-soil dark:text-krishi-sun">
              {lang === "bn" ? profile.designationBn : profile.designationEn}
            </p>
            {profile.certified && (
              <Badge variant="success" className="mt-3">
                <Award className="mr-1 h-3.5 w-3.5" />
                {t("officer.certified")}
              </Badge>
            )}
          </div>
        </div>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          <ProfileField
            icon={MapPin}
            label={t("officer.statRegion")}
            value={lang === "bn" ? profile.regionBn : profile.regionEn}
          />
          <ProfileField
            icon={MapPin}
            label={t("officer.upazila")}
            value={lang === "bn" ? profile.upazilaBn : profile.upazilaEn}
          />
          <ProfileField icon={Mail} label={t("contactPage.emailLabel")} value={profile.email} />
          <ProfileField icon={Phone} label={t("contactPage.phoneLabel")} value={profile.phone} />
        </dl>
      </div>
    </div>
  );
}

function ProfileField({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-3 rounded-lg border border-krishi-mist/80 p-4 dark:border-krishi-dark-border">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-krishi-soil dark:text-krishi-sun" />
      <div>
        <dt className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">{label}</dt>
        <dd className="mt-0.5 font-medium text-krishi-ink dark:text-krishi-dark-text">{value}</dd>
      </div>
    </div>
  );
}
