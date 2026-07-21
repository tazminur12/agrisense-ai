"use client";

import Link from "next/link";
import { ArrowRight, Package, Sprout, Tractor, Wheat } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/hooks/useLanguage";
import { formatShortDate } from "@/lib/format-date";
import type { DashboardActivityItem } from "@/components/dashboard/dashboard-data";
import { cn } from "@/lib/utils";

interface RecentActivityProps {
  items: DashboardActivityItem[];
  isLoading?: boolean;
}

const typeIcon = {
  order: Package,
  plan: Wheat,
  farm: Tractor,
  disease: Sprout,
} as const;

export function RecentActivity({ items, isLoading }: RecentActivityProps) {
  const { lang, t } = useLanguage();

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-40" />
        </CardHeader>
        <CardContent className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full rounded-xl" />
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base md:text-lg">
          {t("dashboard.recentActivity")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="py-6 text-center text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {t("dashboard.noActivity")}
          </p>
        ) : (
          <ul className="space-y-2">
            {items.map((item) => {
              const Icon = typeIcon[item.type];
              const title = lang === "bn" ? item.titleBn : item.titleEn;
              const meta = lang === "bn" ? item.metaBn : item.metaEn;

              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex min-h-[56px] items-center gap-3 rounded-xl border border-transparent px-2 py-2",
                      "transition-colors hover:border-krishi-mist hover:bg-krishi-mist/40",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf",
                      "dark:hover:border-krishi-dark-border dark:hover:bg-krishi-dark-border/40"
                    )}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                      <Icon className="h-4 w-4" aria-hidden />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                        {title}
                      </p>
                      <p className="truncate text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {meta}
                        <span className="mx-1.5">·</span>
                        {formatShortDate(item.at, lang)}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-krishi-leaf/70" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
