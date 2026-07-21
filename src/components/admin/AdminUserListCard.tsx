"use client";

import Link from "next/link";
import {
  ChevronRight,
  Mail,
  MapPin,
  MoreHorizontal,
  Phone,
} from "lucide-react";
import type { AdminUser } from "@/components/admin/admin-data";
import {
  PLAN_LABEL,
  PLAN_VARIANT,
  resolveRoleLabelKey,
} from "@/components/admin/admin-user-ui";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { formatShortDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface AdminUserListCardProps {
  user: AdminUser;
  selected: boolean;
  onToggleSelect: (id: string) => void;
  onSuspend: (id: string) => void;
  onReactivate: (id: string) => void;
  onChangePlan: (user: AdminUser) => void;
  onDelete: (user: AdminUser) => void;
}

export function AdminUserListCard({
  user,
  selected,
  onToggleSelect,
  onSuspend,
  onReactivate,
  onChangePlan,
  onDelete,
}: AdminUserListCardProps) {
  const { lang, t } = useLanguage();
  const district = lang === "bn" ? user.districtBn : user.districtEn;

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-krishi-mist bg-white shadow-sm transition-all hover:border-krishi-leaf/40 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:hover:border-krishi-leaf/30",
        user.status === "suspended" && "opacity-80"
      )}
    >
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-krishi-sprout/10 blur-2xl"
        aria-hidden
      />

      <div className="relative p-4">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex items-start gap-3">
            <Checkbox
              checked={selected}
              onCheckedChange={() => onToggleSelect(user.id)}
              aria-label={user.name}
            />
            <Avatar className="h-11 w-11 shrink-0">
              <AvatarFallback
                className={cn(
                  "text-sm font-semibold",
                  user.status === "active"
                    ? "bg-krishi-leaf/20 text-krishi-canopy dark:text-krishi-sprout"
                    : "bg-krishi-mist text-krishi-ink/50 dark:bg-krishi-dark-border"
                )}
              >
                {user.avatarInitials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <Link
                href={`/admin/users/${user.id}`}
                className="font-semibold text-krishi-ink transition-colors hover:text-krishi-canopy dark:text-krishi-dark-text dark:hover:text-krishi-sprout"
              >
                {user.name}
              </Link>
              <p className="mt-0.5 font-mono text-[10px] text-krishi-ink/40 dark:text-krishi-dark-text/40">
                {user.id}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <Badge variant="secondary">
                  {(() => {
                    const key = resolveRoleLabelKey(user.role);
                    return key ? t(key) : user.role;
                  })()}
                </Badge>
                <Badge variant={PLAN_VARIANT[user.plan]}>
                  {t(PLAN_LABEL[user.plan])}
                </Badge>
                <Badge variant={user.status === "active" ? "success" : "danger"}>
                  {user.status === "active"
                    ? t("admin.statusActive")
                    : t("admin.statusSuspended")}
                </Badge>
              </div>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 shrink-0"
                aria-label={t("admin.viewProfile")}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/admin/users/${user.id}`}>
                  {t("admin.viewDetails")}
                </Link>
              </DropdownMenuItem>
              {user.status === "active" ? (
                <DropdownMenuItem onClick={() => onSuspend(user.id)}>
                  {t("admin.suspend")}
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem onClick={() => onReactivate(user.id)}>
                  {t("admin.reactivateUser")}
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={() => onChangePlan(user)}>
                {t("admin.changePlan")}
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-krishi-danger"
                onClick={() => onDelete(user)}
              >
                {t("admin.delete")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-1.5 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
          <p className="flex items-center gap-2 truncate">
            <Mail className="h-3.5 w-3.5 shrink-0 text-krishi-ink/35" />
            {user.email}
          </p>
          <p className="flex items-center gap-2 font-mono text-xs">
            <Phone className="h-3.5 w-3.5 shrink-0 text-krishi-ink/35" />
            {user.phone}
          </p>
          <p className="flex items-center gap-2 text-xs">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-krishi-ink/35" />
            {district}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-krishi-mist/80 pt-3 dark:border-krishi-dark-border">
          <div className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            <span>{t("admin.colJoined")}: </span>
            <span>{formatShortDate(user.joinedAt, lang)}</span>
            <span className="mx-1.5">·</span>
            <span>{formatRelativeTime(user.lastActiveAt, lang)}</span>
          </div>
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="h-8 gap-1 px-2 text-krishi-canopy dark:text-krishi-sprout"
          >
            <Link href={`/admin/users/${user.id}`}>
              {t("admin.viewDetails")}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
