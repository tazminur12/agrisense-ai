"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { FarmDashboardShell } from "@/components/farms/FarmDashboardShell";
import { useLanguage } from "@/hooks/useLanguage";
import { useFarms } from "@/context/FarmsContext";

interface FarmDashboardLayoutProps {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}

export default function FarmDashboardLayout({
  children,
  params,
}: FarmDashboardLayoutProps) {
  const { id } = use(params);
  const { t } = useLanguage();
  const { getFarm, loading } = useFarms();
  const farm = getFarm(id);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    );
  }

  if (!farm) {
    return (
      <div className="py-16 text-center">
        <p className="text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {t("farms.farmNotFound")}
        </p>
        <Link
          href="/farms"
          className="mt-4 inline-flex items-center gap-2 text-krishi-leaf hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("farms.backToFarms")}
        </Link>
      </div>
    );
  }

  return <FarmDashboardShell farm={farm}>{children}</FarmDashboardShell>;
}
