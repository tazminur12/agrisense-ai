"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NotFoundIllustration } from "@/components/illustrations/NotFoundIllustration";
import { ErrorPageShell } from "@/components/errors/ErrorPageShell";
import { Button } from "@/components/ui/button";
import { ONBOARDING_STATUS_KEY } from "@/lib/onboarding";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/hooks/useLanguage";

export function NotFoundPageContent() {
  const { t } = useLanguage();
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function resolveSession() {
      let signedIn = false;

      try {
        const supabase = createClient();
        const { data } = await supabase.auth.getSession();
        if (data.session) {
          signedIn = true;
        }
      } catch {
        // Supabase may be unconfigured in local dev — fall through to onboarding flag.
      }

      if (!signedIn) {
        try {
          const status = localStorage.getItem(ONBOARDING_STATUS_KEY);
          signedIn = status === "complete" || status === "skipped";
        } catch {
          signedIn = false;
        }
      }

      if (!cancelled) {
        setIsSignedIn(signedIn);
        setChecked(true);
      }
    }

    void resolveSession();

    return () => {
      cancelled = true;
    };
  }, []);

  const homeHref = isSignedIn ? "/dashboard" : "/";
  const homeLabel = isSignedIn ? t("errors.notFoundBackDashboard") : t("errors.notFoundGoHome");

  return (
    <ErrorPageShell
      illustration={<NotFoundIllustration className="h-auto w-full" />}
      title={t("errors.notFoundTitle")}
      subtitle={t("errors.notFoundSubtitle")}
      code={t("errors.notFoundCode")}
    >
      <Button size="lg" className="min-w-[200px]" asChild disabled={!checked}>
        <Link href={homeHref}>{checked ? homeLabel : t("common.loading")}</Link>
      </Button>
    </ErrorPageShell>
  );
}
