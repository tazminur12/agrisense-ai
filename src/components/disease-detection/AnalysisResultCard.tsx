"use client";

import { Share2, Bookmark } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ConfidenceBadge } from "@/components/disease-detection/ConfidenceBadge";
import { useLanguage } from "@/hooks/useLanguage";
import type { DiseaseAnalysisResult } from "@/components/disease-detection/disease-detection-data";
import { toast } from "sonner";

interface AnalysisResultCardProps {
  result: DiseaseAnalysisResult;
  onSave: () => void;
  isSaved?: boolean;
  saving?: boolean;
}

export function AnalysisResultCard({
  result,
  onSave,
  isSaved,
  saving,
}: AnalysisResultCardProps) {
  const { lang, t } = useLanguage();

  const diseaseName =
    lang === "bn" ? result.diseaseName.bn : result.diseaseName.en;
  const cause = lang === "bn" ? result.cause.bn : result.cause.en;
  const treatmentSteps =
    lang === "bn" ? result.treatment.bn : result.treatment.en;
  const pesticide =
    lang === "bn" ? result.pesticide.bn : result.pesticide.en;

  const handleShare = async () => {
    const summary = [
      `${t("diseaseDetection.resultTitle")}: ${diseaseName}`,
      `${t("dashboard.confidence")}: ${result.confidence}%`,
      `${t("diseaseDetection.cause")}: ${cause}`,
      `${t("diseaseDetection.pesticide")}: ${pesticide}`,
    ].join("\n\n");

    if (navigator.share) {
      try {
        await navigator.share({ title: diseaseName, text: summary });
        return;
      } catch {
        // User cancelled or share failed — fall through to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(summary);
      toast.success(t("diseaseDetection.shareCopied"));
    } catch {
      toast.error(t("diseaseDetection.shareFailed"));
    }
  };

  return (
    <Card className="border-krishi-leaf/30">
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
        <div className="min-w-0 flex-1">
          <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {t("diseaseDetection.resultTitle")}
          </p>
          <CardTitle className="mt-1 text-xl md:text-2xl">{diseaseName}</CardTitle>
        </div>
        <ConfidenceBadge confidence={result.confidence} lang={lang} />
      </CardHeader>

      <CardContent className="space-y-5">
        <section>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-krishi-canopy dark:text-krishi-sprout">
            {t("diseaseDetection.cause")}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
            {cause}
          </p>
        </section>

        <Separator />

        <section>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-krishi-canopy dark:text-krishi-sprout">
            {t("diseaseDetection.treatment")}
          </h3>
          <ol className="mt-3 space-y-2">
            {treatmentSteps.map((step, index) => (
              <li
                key={index}
                className="flex gap-3 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-krishi-canopy/10 font-mono text-xs font-semibold text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                  {lang === "bn"
                    ? ["১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"][index] ?? index + 1
                    : index + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <Separator />

        <section>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-krishi-canopy dark:text-krishi-sprout">
            {t("diseaseDetection.pesticide")}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
            {pesticide}
          </p>
        </section>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button
            type="button"
            size="lg"
            className="flex-1"
            onClick={onSave}
            disabled={isSaved || saving}
          >
            <Bookmark className="h-5 w-5" />
            {isSaved
              ? t("diseaseDetection.reportSaved")
              : saving
                ? t("common.loading")
                : t("diseaseDetection.saveReport")}
          </Button>
          <Button
            type="button"
            size="lg"
            variant="secondary"
            className="flex-1"
            onClick={handleShare}
          >
            <Share2 className="h-5 w-5" />
            {t("diseaseDetection.share")}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
