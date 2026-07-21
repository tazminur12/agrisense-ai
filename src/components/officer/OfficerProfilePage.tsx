"use client";

import Image from "next/image";
import {
  Award,
  BadgeCheck,
  Building2,
  Calendar,
  ClipboardCheck,
  GraduationCap,
  Hash,
  Mail,
  MapPin,
  Phone,
  Shield,
  Sprout,
  Users,
} from "lucide-react";
import {
  mockOfficerProfile,
  officerProfileMeta,
  officerProfileMetrics,
  officerRecentActivity,
  regionUnionOptions,
} from "@/components/officer/officer-data";
import { OfficerPageHeader, OfficerStatCard } from "@/components/officer/OfficerShared";
import { Badge } from "@/components/ui/badge";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

const ACTIVITY_ICON = {
  announcement: Calendar,
  training: GraduationCap,
  verification: ClipboardCheck,
  message: Mail,
} as const;

export function OfficerProfilePage() {
  const { t, lang } = useLanguage();
  const profile = mockOfficerProfile;
  const meta = officerProfileMeta;
  const metrics = officerProfileMetrics;

  const designation = lang === "bn" ? profile.designationBn : profile.designationEn;
  const region = lang === "bn" ? profile.regionBn : profile.regionEn;
  const upazila = lang === "bn" ? profile.upazilaBn : profile.upazilaEn;
  const specialization = lang === "bn" ? meta.specializationBn : meta.specializationEn;
  const department = lang === "bn" ? meta.departmentBn : meta.departmentEn;
  const officeAddress = lang === "bn" ? meta.officeAddressBn : meta.officeAddressEn;

  return (
    <div className="space-y-6">
      <OfficerPageHeader
        title={t("officer.navProfile")}
        description={t("officer.profileDescExtended")}
      />

      <section className="relative overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-krishi-sprout/15 blur-3xl dark:bg-krishi-leaf/10"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-12 h-40 w-40 rounded-full bg-krishi-sun/10 blur-3xl"
          aria-hidden
        />

        <div className="border-b border-krishi-mist/80 bg-krishi-rice/40 px-5 py-2.5 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-krishi-canopy dark:text-krishi-sprout">
            <Shield className="h-3.5 w-3.5" />
            {t("officer.profileRoleBadge")}
            <span className="text-krishi-ink/25 dark:text-krishi-dark-text/25">·</span>
            <span className="font-data normal-case tracking-normal text-krishi-ink/55 dark:text-krishi-dark-text/55">
              {meta.employeeId}
            </span>
          </div>
        </div>

        <div className="relative px-5 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
            <div className="relative mx-auto shrink-0 sm:mx-0">
              <div className="relative h-28 w-28 overflow-hidden rounded-2xl ring-1 ring-krishi-mist shadow-md dark:ring-krishi-dark-border sm:h-32 sm:w-32">
                {profile.photoUrl ? (
                  <Image
                    src={profile.photoUrl}
                    alt={profile.fullName}
                    fill
                    className="object-cover"
                    sizes="128px"
                    priority
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-krishi-mist/30 text-3xl font-bold text-krishi-canopy">
                    {profile.fullName.slice(0, 2)}
                  </div>
                )}
              </div>
              {profile.certified ? (
                <span className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-krishi-sprout text-krishi-canopy shadow-sm dark:border-krishi-dark-surface">
                  <BadgeCheck className="h-4 w-4" aria-hidden />
                </span>
              ) : null}
            </div>

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-3xl">
                {profile.fullName}
              </h2>
              <p className="mt-1.5 text-base font-semibold text-krishi-canopy dark:text-krishi-sprout">
                {designation}
              </p>
              <p className="mt-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
                {department}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-krishi-leaf" />
                {region}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 border-t border-krishi-mist/80 pt-5 dark:border-krishi-dark-border sm:justify-start">
            {profile.certified ? (
              <Badge variant="success" className="gap-1 px-2.5 py-1">
                <Award className="h-3.5 w-3.5" />
                {t("officer.certified")}
              </Badge>
            ) : null}
            <Badge variant="outline" className="gap-1 border-krishi-mist bg-white font-data dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50">
              <Hash className="h-3 w-3" />
              {meta.employeeId}
            </Badge>
            <Badge variant="secondary" className="gap-1 bg-krishi-mist/50 dark:bg-krishi-dark-border/50">
              <Calendar className="h-3 w-3" />
              {t("officer.profileJoined")}{" "}
              {formatDisplayDate(new Date(meta.joinedDate), lang)}
            </Badge>
          </div>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <OfficerStatCard
          label={t("officer.profileMetricsFarmers")}
          value={formatNumber(metrics.farmersManaged, lang)}
        />
        <OfficerStatCard
          label={t("officer.profileMetricsVerifications")}
          value={formatNumber(metrics.verificationsHandled, lang)}
        />
        <OfficerStatCard
          label={t("officer.profileMetricsSessions")}
          value={formatNumber(metrics.sessionsConducted, lang)}
        />
        <OfficerStatCard
          label={t("officer.profileMetricsAnnouncements")}
          value={formatNumber(metrics.announcementsSent, lang)}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-3">
          <ProfileSectionCard title={t("officer.profileContactTitle")} icon={Phone}>
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoTile
                icon={Mail}
                label={t("contactPage.emailLabel")}
                value={profile.email}
                href={`mailto:${profile.email}`}
              />
              <InfoTile
                icon={Phone}
                label={t("contactPage.phoneLabel")}
                value={profile.phone}
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
              />
              <InfoTile
                icon={Building2}
                label={t("officer.profileOffice")}
                value={officeAddress}
                className="sm:col-span-2"
              />
            </div>
          </ProfileSectionCard>

          <ProfileSectionCard title={t("officer.profileJurisdiction")} icon={MapPin}>
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoTile icon={MapPin} label={t("officer.statRegion")} value={region} />
              <InfoTile icon={MapPin} label={t("officer.upazila")} value={upazila} />
            </div>
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("officer.profileAssignedUnions")}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {regionUnionOptions.map((union) => (
                  <span
                    key={union.value}
                    className="inline-flex items-center gap-1.5 rounded-full border border-krishi-mist bg-krishi-rice/50 px-3 py-1.5 text-xs font-semibold text-krishi-ink dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40 dark:text-krishi-dark-text"
                  >
                    <Sprout className="h-3 w-3 text-krishi-soil dark:text-krishi-sun" />
                    {lang === "bn" ? union.bn : union.en}
                  </span>
                ))}
              </div>
            </div>
          </ProfileSectionCard>
        </div>

        <div className="space-y-5 lg:col-span-2">
          <ProfileSectionCard title={t("officer.profileCredentialsTitle")} icon={Award}>
            <div className="space-y-4">
              <CredentialRow
                icon={GraduationCap}
                label={t("officer.profileSpecialization")}
                value={specialization}
              />
              <CredentialRow
                icon={Building2}
                label={t("officer.profileDepartment")}
                value={department}
              />
              <CredentialRow
                icon={Hash}
                label={t("officer.profileEmployeeId")}
                value={meta.employeeId}
                mono
              />
              {profile.certified ? (
                <div className="rounded-xl border border-krishi-sprout/40 bg-krishi-sprout/10 p-4 dark:border-krishi-sprout/25 dark:bg-krishi-sprout/5">
                  <div className="flex items-start gap-3">
                    <Award className="mt-0.5 h-5 w-5 shrink-0 text-krishi-canopy dark:text-krishi-sprout" />
                    <div>
                      <p className="text-sm font-bold text-krishi-canopy dark:text-krishi-sprout">
                        {t("officer.certified")}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
                        {t("officer.profileCertifiedDesc")}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </ProfileSectionCard>

          <ProfileSectionCard title={t("officer.profileServiceRecord")} icon={Users}>
            <ul className="space-y-3">
              {officerRecentActivity.slice(0, 4).map((item) => {
                const Icon = ACTIVITY_ICON[item.type];
                return (
                  <li
                    key={item.id}
                    className="flex gap-3 rounded-xl border border-krishi-mist/80 bg-krishi-rice/30 p-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/30"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-krishi-soil/10 text-krishi-soil dark:bg-krishi-sun/15 dark:text-krishi-sun">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium leading-snug text-krishi-ink dark:text-krishi-dark-text">
                        {lang === "bn" ? item.titleBn : item.titleEn}
                      </p>
                      <p className="mt-1 text-[11px] text-krishi-ink/45 dark:text-krishi-dark-text/45">
                        {formatRelativeTime(new Date(item.at), lang)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </ProfileSectionCard>
        </div>
      </div>
    </div>
  );
}

function ProfileSectionCard({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof Phone;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-soil/5 via-krishi-rice/50 to-krishi-sun/5 px-5 py-4 dark:border-krishi-dark-border dark:from-krishi-soil/10 dark:via-krishi-dark-surface dark:to-krishi-sun/5">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-krishi-soil dark:text-krishi-sun" />
          <h3 className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">{title}</h3>
        </div>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function InfoTile({
  icon: Icon,
  label,
  value,
  href,
  className,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
  className?: string;
}) {
  const content = (
    <>
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-krishi-soil dark:text-krishi-sun" />
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
          {label}
        </p>
        <p className="mt-1 text-sm font-semibold leading-snug text-krishi-ink dark:text-krishi-dark-text">
          {value}
        </p>
      </div>
    </>
  );

  const baseClass = cn(
    "flex gap-3 rounded-xl border border-krishi-mist/80 bg-krishi-rice/25 p-4 transition-colors dark:border-krishi-dark-border dark:bg-krishi-dark-bg/25",
    href && "hover:border-krishi-soil/30 hover:bg-krishi-soil/5 dark:hover:border-krishi-sun/25",
    className
  );

  if (href) {
    return (
      <a href={href} className={baseClass}>
        {content}
      </a>
    );
  }

  return <div className={baseClass}>{content}</div>;
}

function CredentialRow({
  icon: Icon,
  label,
  value,
  mono,
}: {
  icon: typeof Award;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-krishi-soil/10 text-krishi-soil dark:bg-krishi-sun/15 dark:text-krishi-sun">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
          {label}
        </p>
        <p
          className={cn(
            "mt-0.5 text-sm font-semibold leading-snug text-krishi-ink dark:text-krishi-dark-text",
            mono && "font-data"
          )}
        >
          {value}
        </p>
      </div>
    </div>
  );
}
