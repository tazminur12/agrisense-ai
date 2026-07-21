"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { isOnboardingDone } from "@/lib/onboarding";

function OnboardingGateFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-krishi-rice dark:bg-krishi-dark-bg">
      <div className="h-8 w-8 animate-pulse rounded-full bg-krishi-mist dark:bg-krishi-dark-border" />
    </div>
  );
}

export function OnboardingGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setMounted(true);
    const done = isOnboardingDone();
    setAllowed(done);
    if (!done) {
      router.replace("/onboarding");
    }
  }, [pathname, router]);

  if (!mounted) {
    return <OnboardingGateFallback />;
  }

  if (!allowed) {
    return <OnboardingGateFallback />;
  }

  return <>{children}</>;
}
