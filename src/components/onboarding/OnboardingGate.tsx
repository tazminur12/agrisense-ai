"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { isOnboardingDone } from "@/lib/onboarding";

export function OnboardingGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isOnboardingDone()) {
      router.replace("/onboarding");
    }
  }, [pathname, router]);

  if (!isOnboardingDone()) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-pulse rounded-full bg-krishi-mist dark:bg-krishi-dark-border" />
      </div>
    );
  }

  return <>{children}</>;
}
