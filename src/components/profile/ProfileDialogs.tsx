"use client";

import { useState } from "react";
import { Phone, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { PublicProfile } from "@/components/profile/profile-data";
import { useLanguage } from "@/hooks/useLanguage";
import { toast } from "sonner";

interface ProfileContactDialogProps {
  profile: PublicProfile | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProfileContactDialog({
  profile,
  open,
  onOpenChange,
}: ProfileContactDialogProps) {
  const { lang, t } = useLanguage();

  if (!profile) return null;

  const displayName = lang === "bn" ? profile.nameBn : profile.nameEn;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t("common.cancel")}>
        <DialogHeader>
          <DialogTitle>{t("profile.contactTitle")}</DialogTitle>
          <DialogDescription>
            {t("profile.contactDesc")} {displayName}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2">
          <Button asChild size="lg" className="min-h-[44px] w-full">
            <a href={`tel:${profile.phone}`}>
              <Phone className="h-4 w-4" aria-hidden />
              {profile.phone}
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="min-h-[44px] w-full"
            onClick={() => {
              toast.info(t("profile.messageSoon"));
              onOpenChange(false);
            }}
          >
            <MessageSquare className="h-4 w-4" aria-hidden />
            {t("profile.sendMessage")}
          </Button>
        </div>
        <DialogFooter />
      </DialogContent>
    </Dialog>
  );
}

const REPORT_REASONS = [
  "profile.reportSpam",
  "profile.reportFraud",
  "profile.reportHarassment",
  "profile.reportFake",
  "profile.reportOther",
] as const;

interface ProfileReportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userName: string;
}

export function ProfileReportDialog({
  open,
  onOpenChange,
  userName,
}: ProfileReportDialogProps) {
  const { t } = useLanguage();
  const [reason, setReason] = useState<string>("");

  const handleSubmit = () => {
    if (!reason) return;
    toast.success(t("profile.reportSubmitted"));
    setReason("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t("common.cancel")}>
        <DialogHeader>
          <DialogTitle>{t("profile.reportTitle")}</DialogTitle>
          <DialogDescription>
            {t("profile.reportDesc")} {userName}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          {REPORT_REASONS.map((key) => (
            <label
              key={key}
              className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border border-krishi-mist px-3 py-2 transition-colors has-[:checked]:border-krishi-leaf has-[:checked]:bg-krishi-canopy/5 dark:border-krishi-dark-border"
            >
              <input
                type="radio"
                name="report-reason"
                value={key}
                checked={reason === key}
                onChange={() => setReason(key)}
                className="h-4 w-4 accent-krishi-leaf"
              />
              <span className="text-sm">{t(key)}</span>
            </label>
          ))}
        </div>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {t("common.cancel")}
          </Button>
          <Button type="button" disabled={!reason} onClick={handleSubmit}>
            {t("profile.reportSubmit")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
