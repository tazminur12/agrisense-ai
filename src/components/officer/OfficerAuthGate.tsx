"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { checkAgricultureOfficerAccess } from "@/lib/officer/auth";
import { useLanguage } from "@/hooks/useLanguage";

interface OfficerAuthGateProps {
  children: ReactNode;
}

export function OfficerAuthGate({ children }: OfficerAuthGateProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [authorized, setAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function verify() {
      const { authorized: ok } = await checkAgricultureOfficerAccess();
      if (cancelled) return;

      if (!ok) {
        toast.error(t("officer.unauthorized"));
        router.replace("/dashboard");
        return;
      }

      setAuthorized(true);
    }

    verify();
    return () => {
      cancelled = true;
    };
  }, [router, t]);

  if (authorized !== true) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-krishi-rice p-6 dark:bg-krishi-dark-bg">
        <div className="w-full max-w-md space-y-4">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </div>
    );
  }

  return children;
}
