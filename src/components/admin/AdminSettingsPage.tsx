"use client";

import { useMemo, useState } from "react";
import {
  Megaphone,
  Send,
  Settings2,
  ToggleLeft,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";
import { AdminAccountCard } from "@/components/admin/AdminAccountCard";
import { AdminPageHeader } from "@/components/admin/AdminShared";
import { adminAccounts, featureFlags } from "@/components/admin/admin-data";
import {
  FLAG_META,
  SETTINGS_SECTION_ICON,
} from "@/components/admin/admin-settings-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

const BROADCAST_MAX = 500;

export function AdminSettingsPage() {
  const { lang, t } = useLanguage();
  const [flags, setFlags] = useState(featureFlags);
  const [broadcast, setBroadcast] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");

  const stats = useMemo(() => {
    const activeAdmins = adminAccounts.filter((a) => a.active).length;
    const enabledFlags = flags.filter((f) => f.enabled).length;
    const maintenanceOn = flags.find((f) => f.key === "maintenance_mode")?.enabled ?? false;
    return {
      totalAdmins: adminAccounts.length,
      activeAdmins,
      enabledFlags,
      totalFlags: flags.length,
      maintenanceOn,
    };
  }, [flags]);

  const toggleFlag = (id: string, checked: boolean) => {
    setFlags((prev) => {
      const next = prev.map((f) => (f.id === id ? { ...f, enabled: checked } : f));
      const flag = next.find((f) => f.id === id);
      if (flag?.key === "maintenance_mode" && checked) {
        toast.warning(t("admin.settingsMaintenanceWarning"));
      } else {
        toast.success(t("admin.settingsFlagUpdated"));
      }
      return next;
    });
  };

  const sendBroadcast = () => {
    if (!broadcast.trim()) {
      toast.error(t("admin.settingsBroadcastEmpty"));
      return;
    }
    toast.success(t("admin.broadcastSent"));
    setBroadcast("");
  };

  const inviteAdmin = () => {
    const email = inviteEmail.trim();
    if (!email) {
      toast.error(t("admin.settingsInviteEmpty"));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error(t("admin.settingsInviteInvalid"));
      return;
    }
    toast.success(t("admin.inviteSent"));
    setInviteEmail("");
  };

  const TeamIcon = SETTINGS_SECTION_ICON.team;
  const FlagsIcon = SETTINGS_SECTION_ICON.flags;
  const BroadcastIcon = SETTINGS_SECTION_ICON.broadcast;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navSettings")}
        description={t("admin.settingsDescExtended")}
      />

      <section className="relative overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-krishi-canopy/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-krishi-sun/12 blur-3xl"
          aria-hidden
        />
        <div className="relative border-b border-krishi-mist/80 bg-krishi-rice/40 px-5 py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-krishi-soil dark:text-krishi-sun">
            <Settings2 className="h-3.5 w-3.5" />
            {t("admin.settingsPlatformBadge")}
          </div>
        </div>
        <div className="relative grid gap-4 p-5 sm:grid-cols-2 sm:p-8 xl:grid-cols-4">
          <HeroStat
            label={t("admin.settingsTotalAdmins")}
            value={formatNumber(stats.totalAdmins, lang)}
            hint={t("admin.settingsTotalAdminsHint")}
            accent="text-krishi-canopy dark:text-krishi-sprout"
          />
          <HeroStat
            label={t("admin.settingsActiveAdmins")}
            value={formatNumber(stats.activeAdmins, lang)}
            hint={t("admin.settingsActiveAdminsHint")}
            accent="text-krishi-leaf"
          />
          <HeroStat
            label={t("admin.settingsFlagsEnabled")}
            value={`${formatNumber(stats.enabledFlags, lang)}/${formatNumber(stats.totalFlags, lang)}`}
            hint={t("admin.settingsFlagsEnabledHint")}
            accent="text-krishi-soil dark:text-krishi-sun"
          />
          <HeroStat
            label={t("admin.settingsPlatformStatus")}
            value={
              stats.maintenanceOn
                ? t("admin.settingsStatusMaintenance")
                : t("admin.settingsStatusOperational")
            }
            hint={
              stats.maintenanceOn
                ? t("admin.settingsStatusMaintenanceHint")
                : t("admin.settingsStatusOperationalHint")
            }
            accent={stats.maintenanceOn ? "text-krishi-danger" : "text-krishi-leaf"}
            statusDot={stats.maintenanceOn ? "danger" : "success"}
          />
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-5">
        <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm xl:col-span-3">
          <CardHeader className="border-b border-krishi-mist bg-krishi-rice/50 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
            <SectionHeading
              icon={TeamIcon}
              title={t("admin.adminAccounts")}
              description={t("admin.settingsTeamDesc")}
            />
          </CardHeader>
          <CardContent className="space-y-4 p-4 sm:p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {adminAccounts.map((account) => (
                <AdminAccountCard key={account.id} account={account} />
              ))}
            </div>

            <div className="rounded-2xl border border-dashed border-krishi-mist bg-krishi-rice/40 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
              <p className="mb-3 flex items-center gap-2 text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                <UserPlus className="h-4 w-4 text-krishi-leaf" />
                {t("admin.inviteAdmin")}
              </p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="flex-1 space-y-1.5">
                  <Label htmlFor="invite-email" className="sr-only">
                    {t("admin.inviteEmail")}
                  </Label>
                  <Input
                    id="invite-email"
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder={t("admin.inviteEmail")}
                    className="rounded-xl bg-white dark:bg-krishi-dark-surface"
                  />
                </div>
                <Button
                  className="gap-2 rounded-xl bg-krishi-canopy sm:min-w-[140px]"
                  onClick={inviteAdmin}
                >
                  <UserPlus className="h-4 w-4" />
                  {t("admin.inviteAdmin")}
                </Button>
              </div>
              <p className="mt-2 text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("admin.settingsInviteHint")}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm xl:col-span-2">
          <CardHeader className="border-b border-krishi-mist bg-krishi-rice/50 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
            <SectionHeading
              icon={FlagsIcon}
              title={t("admin.featureFlags")}
              description={t("admin.settingsFlagsDesc")}
            />
          </CardHeader>
          <CardContent className="space-y-3 p-4 sm:p-6">
            {flags.map((flag) => {
              const meta = FLAG_META[flag.key];
              const Icon = meta?.icon ?? ToggleLeft;
              const caution = meta?.caution;

              return (
                <div
                  key={flag.id}
                  className={cn(
                    "flex items-start justify-between gap-4 rounded-2xl border p-4 transition-colors",
                    flag.enabled && caution
                      ? "border-krishi-danger/30 bg-krishi-danger/5 dark:border-krishi-danger/40"
                      : flag.enabled
                        ? "border-krishi-leaf/30 bg-krishi-sprout/10 dark:border-krishi-leaf/25"
                        : "border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-bg/30"
                  )}
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                        flag.enabled
                          ? caution
                            ? "bg-krishi-danger/10 text-krishi-danger"
                            : "bg-krishi-leaf/10 text-krishi-leaf"
                          : "bg-krishi-mist text-krishi-ink/45 dark:bg-krishi-dark-border dark:text-krishi-dark-text/45"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <Label htmlFor={flag.id} className="cursor-pointer font-medium">
                        {t(flag.labelKey)}
                      </Label>
                      {meta?.descKey && (
                        <p className="mt-1 text-xs leading-relaxed text-krishi-ink/55 dark:text-krishi-dark-text/55">
                          {t(meta.descKey)}
                        </p>
                      )}
                      <Badge
                        variant={flag.enabled ? (caution ? "danger" : "success") : "secondary"}
                        className="mt-2"
                      >
                        {flag.enabled ? t("admin.active") : t("admin.inactive")}
                      </Badge>
                    </div>
                  </div>
                  <Switch
                    id={flag.id}
                    checked={flag.enabled}
                    onCheckedChange={(checked) => toggleFlag(flag.id, checked)}
                    aria-label={t(flag.labelKey)}
                  />
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm">
        <CardHeader className="border-b border-krishi-mist bg-krishi-rice/50 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
          <SectionHeading
            icon={BroadcastIcon}
            title={t("admin.broadcast")}
            description={t("admin.settingsBroadcastDesc")}
          />
        </CardHeader>
        <CardContent className="p-4 sm:p-6">
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <Label htmlFor="broadcast-message" className="mb-2 block text-sm font-medium">
                {t("admin.settingsBroadcastLabel")}
              </Label>
              <Textarea
                id="broadcast-message"
                value={broadcast}
                onChange={(e) => setBroadcast(e.target.value.slice(0, BROADCAST_MAX))}
                placeholder={t("admin.broadcastPlaceholder")}
                className="min-h-[140px] rounded-xl bg-white dark:bg-krishi-dark-surface"
                rows={5}
              />
              <div className="mt-2 flex items-center justify-between text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
                <span>{t("admin.settingsBroadcastHint")}</span>
                <span className="font-mono">
                  {formatNumber(broadcast.length, lang)}/{formatNumber(BROADCAST_MAX, lang)}
                </span>
              </div>
              <Button
                className="mt-4 gap-2 rounded-xl bg-krishi-canopy"
                onClick={sendBroadcast}
                disabled={!broadcast.trim()}
              >
                <Send className="h-4 w-4" />
                {t("admin.sendBroadcast")}
              </Button>
            </div>

            <div className="rounded-2xl border border-krishi-mist bg-gradient-to-br from-krishi-rice via-white to-krishi-mist/40 p-5 dark:border-krishi-dark-border dark:from-krishi-dark-bg dark:via-krishi-dark-surface dark:to-krishi-dark-border/30 lg:col-span-2">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-krishi-sun/20 text-krishi-soil dark:text-krishi-sun">
                  <Megaphone className="h-4 w-4" />
                </div>
                <p className="text-sm font-semibold">{t("admin.settingsBroadcastPreview")}</p>
              </div>
              <div className="rounded-xl border border-krishi-mist bg-white/90 p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-bg/80">
                <p className="text-xs font-semibold uppercase tracking-wider text-krishi-leaf">
                  AgriSense AI
                </p>
                <p className="mt-2 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                  {broadcast.trim() || t("admin.settingsBroadcastPreviewEmpty")}
                </p>
              </div>
              <p className="mt-3 text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("admin.settingsBroadcastReach")}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function HeroStat({
  label,
  value,
  hint,
  accent,
  statusDot,
}: {
  label: string;
  value: string;
  hint: string;
  accent: string;
  statusDot?: "success" | "danger";
}) {
  return (
    <div className="rounded-xl border border-krishi-mist/60 bg-white/80 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">{label}</p>
        {statusDot && (
          <span
            className={cn(
              "h-2 w-2 rounded-full",
              statusDot === "danger" ? "bg-krishi-danger animate-pulse" : "bg-krishi-sprout"
            )}
          />
        )}
      </div>
      <p className={cn("mt-1 font-mono text-2xl font-semibold sm:text-3xl", accent)}>{value}</p>
      <p className="mt-1 text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">{hint}</p>
    </div>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h2 className="text-base font-semibold text-krishi-ink dark:text-krishi-dark-text">
          {title}
        </h2>
        <p className="mt-0.5 text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
          {description}
        </p>
      </div>
    </div>
  );
}
