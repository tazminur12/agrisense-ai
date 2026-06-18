"use client";

import Link from "next/link";
import { ShieldOff } from "lucide-react";
import { PendingVerificationIllustration } from "@/components/illustrations/PendingVerificationIllustration";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export type LoginBlockedView = "pending_officer" | "suspended" | "rejected";

interface LoginStatusMessageProps {
  view: LoginBlockedView;
  onBack: () => void;
}

export function LoginStatusMessage({ view, onBack }: LoginStatusMessageProps) {
  const { t } = useLanguage();

  const isPending = view === "pending_officer";
  const isSuspended = view === "suspended";

  const title = isPending
    ? t("auth.officerPendingTitle")
    : isSuspended
      ? t("auth.accountSuspendedTitle")
      : t("auth.accountRejectedTitle");

  const message = isPending
    ? t("auth.officerPendingMessage")
    : isSuspended
      ? t("auth.accountSuspendedMessage")
      : t("auth.accountRejectedMessage");

  return (
    <div
      className={cn(
        "rounded-2xl border p-6 text-center shadow-sm backdrop-blur-sm sm:p-8",
        isPending
          ? "border-krishi-sun/40 bg-krishi-sun/10"
          : "border-krishi-mist/80 bg-white/80 dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80"
      )}
    >
      <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center">
        {isPending ? (
          <PendingVerificationIllustration className="h-full w-full" />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-krishi-mist dark:bg-krishi-dark-border">
            <ShieldOff
              className="h-8 w-8 text-krishi-ink/45 dark:text-krishi-dark-text/45"
              aria-hidden
            />
          </div>
        )}
      </div>

      <h2
        className={cn(
          "text-xl font-semibold tracking-tight",
          isPending
            ? "text-krishi-soil dark:text-krishi-sun"
            : "text-krishi-ink/80 dark:text-krishi-dark-text/80"
        )}
      >
        {title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
        {message}
      </p>

      <div className="mt-6 flex flex-col gap-3">
        <Button variant="outline" className="w-full" asChild>
          <Link href="/contact">{t("auth.contactSupport")}</Link>
        </Button>
        <Button variant="ghost" className="w-full" onClick={onBack}>
          {t("auth.backToLogin")}
        </Button>
      </div>
    </div>
  );
}
