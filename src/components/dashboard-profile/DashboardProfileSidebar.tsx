"use client";

import Link from "next/link";
import {
  ArrowRight,
  Crown,
  Mail,
  Phone,
  Shield,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DashboardUserProfile } from "@/components/dashboard-profile/dashboard-profile-data";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface DashboardProfileSidebarProps {
  profile: DashboardUserProfile;
}

const planLabels = {
  free: "pricing.freeName",
  pro: "pricing.proName",
  enterprise: "pricing.enterpriseName",
} as const;

export function DashboardProfileSidebar({ profile }: DashboardProfileSidebarProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <Card className="overflow-hidden rounded-2xl border-krishi-mist/80 shadow-sm dark:border-krishi-dark-border">
        <CardHeader className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-rice to-white pb-4 dark:border-krishi-dark-border dark:from-krishi-dark-bg dark:to-krishi-dark-surface">
          <CardTitle className="text-base">{t("dashboardProfile.contactCard")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 p-5">
          <ContactRow icon={Mail} label={t("settings.email")} value={profile.email} />
          <ContactRow icon={Phone} label={t("settings.phone")} value={profile.phone} />
          <ContactRow
            icon={Shield}
            label={t("dashboardProfile.accountStatus")}
            value={t("dashboardProfile.statusActive")}
          />
        </CardContent>
      </Card>

      <Card className="overflow-hidden rounded-2xl border-krishi-canopy/20 bg-linear-to-br from-krishi-canopy/5 to-krishi-leaf/5 shadow-sm dark:border-krishi-leaf/20 dark:from-krishi-canopy/10 dark:to-krishi-leaf/5">
        <CardContent className="p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                <Crown className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-krishi-ink/45 dark:text-krishi-dark-text/45">
                  {t("dashboardProfile.currentPlan")}
                </p>
                <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {t(planLabels[profile.plan])}
                </p>
              </div>
            </div>
            <Badge variant={profile.plan === "free" ? "secondary" : "success"}>
              {profile.plan === "free"
                ? t("dashboardProfile.planFreeBadge")
                : t("dashboardProfile.planProBadge")}
            </Badge>
          </div>
          <p className="text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
            {t("dashboardProfile.planHint")}
          </p>
          <Button asChild variant="outline" className="mt-4 w-full gap-2">
            <Link href="/settings">
              {t("dashboardProfile.upgradePlan")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-krishi-mist/80 shadow-sm dark:border-krishi-dark-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t("dashboardProfile.quickLinks")}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 p-5 pt-0">
          {[
            { href: "/farms", label: t("nav.farms") },
            { href: "/disease-detection", label: t("nav.diseaseDetection") },
            { href: "/marketplace/manage", label: t("nav.marketplace") },
            { href: "/settings", label: t("nav.settings") },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="flex min-h-11 items-center justify-between rounded-xl border border-krishi-mist/80 px-3 py-2.5 text-sm font-medium text-krishi-ink transition-colors hover:border-krishi-leaf/35 hover:bg-krishi-mist/30 dark:border-krishi-dark-border dark:text-krishi-dark-text dark:hover:bg-krishi-dark-bg/50"
            >
              {label}
              <ArrowRight className="h-4 w-4 text-krishi-leaf dark:text-krishi-sprout" />
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-krishi-mist/25 px-3 py-2.5 dark:bg-krishi-dark-bg/50">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-krishi-canopy dark:bg-krishi-dark-surface dark:text-krishi-sprout">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-krishi-ink/50 dark:text-krishi-dark-text/50">
          {label}
        </p>
        <p className={cn("truncate text-sm font-medium text-krishi-ink dark:text-krishi-dark-text")}>
          {value}
        </p>
      </div>
    </div>
  );
}
