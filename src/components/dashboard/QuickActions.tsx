"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import {
  Camera,
  MessageSquare,
  Plus,
  Store,
  Truck,
  Wheat,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const actions: {
  href: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  icon: ComponentType<{ className?: string }>;
  accent: string;
  bg: string;
}[] = [
  {
    href: "/disease-detection",
    titleKey: "dashboard.detectDisease",
    descKey: "dashboard.detectDiseaseDesc",
    icon: Camera,
    accent: "text-krishi-canopy dark:text-krishi-sprout",
    bg: "bg-krishi-canopy/10 dark:bg-krishi-leaf/15",
  },
  {
    href: "/farms",
    titleKey: "dashboard.addNewFarm",
    descKey: "dashboard.addNewFarmDesc",
    icon: Plus,
    accent: "text-krishi-leaf",
    bg: "bg-krishi-leaf/10 dark:bg-krishi-leaf/15",
  },
  {
    href: "/ai-assistant",
    titleKey: "dashboard.chatWithAI",
    descKey: "dashboard.chatWithAIDesc",
    icon: MessageSquare,
    accent: "text-krishi-soil dark:text-krishi-sun",
    bg: "bg-krishi-sun/15",
  },
  {
    href: "/marketplace/manage",
    titleKey: "dashboard.sellProduce",
    descKey: "dashboard.sellProduceDesc",
    icon: Store,
    accent: "text-krishi-canopy dark:text-krishi-sprout",
    bg: "bg-krishi-canopy/10 dark:bg-krishi-leaf/15",
  },
  {
    href: "/delivery-payment",
    titleKey: "dashboard.manageOrders",
    descKey: "dashboard.manageOrdersDesc",
    icon: Truck,
    accent: "text-krishi-leaf",
    bg: "bg-krishi-leaf/10 dark:bg-krishi-leaf/15",
  },
  {
    href: "/crop-planning",
    titleKey: "dashboard.planCrop",
    descKey: "dashboard.planCropDesc",
    icon: Wheat,
    accent: "text-krishi-soil dark:text-krishi-sun",
    bg: "bg-krishi-sun/15",
  },
];

interface QuickActionsProps {
  isLoading?: boolean;
}

export function QuickActions({ isLoading }: QuickActionsProps) {
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-6 w-32" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="flex flex-col items-center gap-3 p-6">
                <Skeleton className="h-12 w-12 rounded-xl" />
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <section aria-labelledby="quick-actions-heading">
      <h2
        id="quick-actions-heading"
        className="mb-3 text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text"
      >
        {t("dashboard.quickActions")}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {actions.map(({ href, titleKey, descKey, icon: Icon, accent, bg }) => (
          <Link
            key={href}
            href={href}
            className="group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:focus-visible:ring-offset-krishi-dark-bg"
          >
            <Card className="h-full transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-krishi-leaf/30 group-hover:shadow-md">
              <CardContent className="flex min-h-[132px] flex-col items-start gap-3 p-5 sm:items-center sm:text-center">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${bg}`}
                >
                  <Icon className={`h-6 w-6 ${accent}`} aria-hidden />
                </div>
                <div>
                  <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                    {t(titleKey)}
                  </p>
                  <p className="mt-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                    {t(descKey)}
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
