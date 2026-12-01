"use client";

import { CloudOff, Wifi } from "lucide-react";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function OfflineBanner() {
  const online = useOnlineStatus();
  const { t } = useLanguage();

  if (online) return null;

  return (
    <div
      role="status"
      className={cn(
        "sticky top-0 z-50 border-b border-krishi-sun/30 bg-krishi-sun/15 px-4 py-2.5",
        "text-center text-sm font-medium text-krishi-soil dark:border-krishi-sun/20 dark:bg-krishi-sun/10 dark:text-krishi-sun"
      )}
    >
      <span className="inline-flex items-center justify-center gap-2">
        <CloudOff className="h-4 w-4 shrink-0" aria-hidden />
        {t("offline.banner")}
        <Wifi className="hidden h-4 w-4 sm:inline" aria-hidden />
      </span>
    </div>
  );
}
