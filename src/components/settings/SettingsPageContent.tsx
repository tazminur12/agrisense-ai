"use client";

import { User, Bell, Globe, CreditCard, Gift } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LanguageThemeTab } from "@/components/settings/LanguageThemeTab";
import { NotificationPrefsTab } from "@/components/settings/NotificationPrefsTab";
import { ProfileTab } from "@/components/settings/ProfileTab";
import { ReferralTab } from "@/components/settings/ReferralTab";
import { SubscriptionTab } from "@/components/settings/SubscriptionTab";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const SETTINGS_TABS: {
  value: string;
  labelKey: TranslationKey;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { value: "profile", labelKey: "settings.tabProfile", icon: User },
  {
    value: "notifications",
    labelKey: "settings.tabNotifications",
    icon: Bell,
  },
  { value: "language", labelKey: "settings.tabLanguageTheme", icon: Globe },
  {
    value: "subscription",
    labelKey: "settings.tabSubscription",
    icon: CreditCard,
  },
  { value: "referral", labelKey: "settings.tabReferral", icon: Gift },
];

export function SettingsPageContent() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
          {t("pages.settings")}
        </h1>
        <p className="mt-2 text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {t("pages.settingsDesc")}
        </p>
      </div>

      <Tabs defaultValue="profile" className="flex flex-col gap-6 lg:flex-row">
        <TabsList
          className={cn(
            "h-auto w-full shrink-0 flex-row justify-start overflow-x-auto lg:w-56 lg:flex-col lg:items-stretch lg:overflow-visible"
          )}
        >
          {SETTINGS_TABS.map(({ value, labelKey, icon: Icon }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="shrink-0 justify-start gap-2 lg:w-full"
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{t(labelKey)}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="min-w-0 flex-1">
          <TabsContent value="profile" className="mt-0">
            <ProfileTab />
          </TabsContent>
          <TabsContent value="notifications" className="mt-0">
            <NotificationPrefsTab />
          </TabsContent>
          <TabsContent value="language" className="mt-0">
            <LanguageThemeTab />
          </TabsContent>
          <TabsContent value="subscription" className="mt-0">
            <SubscriptionTab />
          </TabsContent>
          <TabsContent value="referral" className="mt-0">
            <ReferralTab />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
