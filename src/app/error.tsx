"use client";

import { ServerErrorIllustration } from "@/components/illustrations/ServerErrorIllustration";
import { ErrorPageShell } from "@/components/errors/ErrorPageShell";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const { t } = useLanguage();

  const code = error.digest
    ? `${t("errors.serverCode")} ${error.digest}`
    : t("errors.serverCodeGeneric");

  const reportSubject = encodeURIComponent(t("errors.serverReportSubject"));
  const reportHref = `mailto:support@agrisense.ai?subject=${reportSubject}`;

  return (
    <ErrorPageShell
      illustration={<ServerErrorIllustration className="mx-auto h-auto w-full max-w-[140px]" />}
      title={t("errors.serverTitle")}
      subtitle={t("errors.serverSubtitle")}
      code={code}
    >
      <Button size="lg" className="min-w-[200px]" onClick={reset}>
        {t("errors.serverTryAgain")}
      </Button>
      <a
        href={reportHref}
        className="text-sm text-krishi-leaf underline-offset-4 transition-colors hover:text-krishi-canopy hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:focus-visible:ring-offset-krishi-dark-bg"
      >
        {t("errors.serverReportIssue")}
      </a>
    </ErrorPageShell>
  );
}
