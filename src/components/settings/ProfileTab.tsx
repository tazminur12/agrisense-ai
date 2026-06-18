"use client";

import { useRef, useState } from "react";
import { Camera } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { mockUserProfile } from "@/components/settings/settings-data";
import { useLanguage } from "@/hooks/useLanguage";

export function ProfileTab() {
  const { t } = useLanguage();
  const fileRef = useRef<HTMLInputElement>(null);
  const [profile, setProfile] = useState(mockUserProfile);
  const [avatarPreview, setAvatarPreview] = useState<string | undefined>(
    profile.avatarUrl
  );

  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setAvatarPreview(url);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t("settings.saveSuccess"));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("settings.profileTitle")}</CardTitle>
        <CardDescription>{t("settings.profileDesc")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSave} className="space-y-6">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <div className="relative">
              <Avatar className="h-24 w-24">
                {avatarPreview && <AvatarImage src={avatarPreview} alt="" />}
                <AvatarFallback className="text-lg">{initials}</AvatarFallback>
              </Avatar>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full border border-krishi-mist bg-white text-krishi-canopy shadow-sm transition-colors hover:bg-krishi-mist/50 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-sprout"
                aria-label={t("settings.changeAvatar")}
              >
                <Camera className="h-4 w-4" />
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handleAvatarChange}
              />
            </div>
            <p className="text-center text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60 sm:text-left">
              {t("settings.avatarHint")}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="profile-name">{t("settings.name")}</Label>
              <Input
                id="profile-name"
                value={profile.name}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, name: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="profile-phone">{t("settings.phone")}</Label>
              <Input
                id="profile-phone"
                type="tel"
                value={profile.phone}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, phone: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="profile-email">{t("settings.email")}</Label>
              <Input
                id="profile-email"
                type="email"
                value={profile.email}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, email: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="profile-location">{t("settings.location")}</Label>
              <Input
                id="profile-location"
                value={profile.location}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, location: e.target.value }))
                }
              />
            </div>
          </div>

          <Button type="submit" className="min-h-[44px]">
            {t("common.save")}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
