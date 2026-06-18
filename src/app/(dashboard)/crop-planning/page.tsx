"use client";

import { useCallback, useState } from "react";
import { BarChart3, GitCompare, Save, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CropPlanningEmptyState } from "@/components/crop-planning/CropPlanningEmptyState";
import { CropPlanningForm } from "@/components/crop-planning/CropPlanningForm";
import { CropPlanningHistory } from "@/components/crop-planning/CropPlanningHistory";
import { CropPlanningLoader } from "@/components/crop-planning/CropPlanningLoader";
import { CropPlanningSteps } from "@/components/crop-planning/CropPlanningSteps";
import { CropComparisonView } from "@/components/crop-planning/CropComparisonView";
import { CropRecommendationCard } from "@/components/crop-planning/CropRecommendationCard";
import {
  mockSavedPlans,
  planningLocations,
  simulateCropPlanning,
  type CropPlanningInput,
  type CropRecommendation,
  type SavedCropPlan,
} from "@/components/crop-planning/crop-planning-data";
import { useLanguage } from "@/hooks/useLanguage";
import { toast } from "sonner";

const defaultInput: CropPlanningInput = {
  locationId: planningLocations[0]?.id ?? "",
  landSize: 2,
  landUnit: "bigha",
  season: "rabi",
};

export default function CropPlanningPage() {
  const { lang, t } = useLanguage();

  const [form, setForm] = useState<CropPlanningInput>(defaultInput);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<CropRecommendation[] | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [compareMode, setCompareMode] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedCropId, setSelectedCropId] = useState<string | null>(null);
  const [savedPlans, setSavedPlans] = useState<SavedCropPlan[]>(mockSavedPlans);
  const [isSaved, setIsSaved] = useState(false);

  const currentStep = isAnalyzing ? 2 : results ? 3 : 1;
  const showEmpty = !results && !isAnalyzing;

  const validate = useCallback(() => {
    if (!form.locationId) {
      setFormError(t("cropPlanning.selectLocation"));
      return false;
    }
    if (!form.landSize || form.landSize <= 0) {
      setFormError(t("cropPlanning.landSizePositive"));
      return false;
    }
    setFormError(null);
    return true;
  }, [form, t]);

  const handleAnalyze = async () => {
    if (!validate()) return;
    setIsAnalyzing(true);
    setResults(null);
    setCompareMode(false);
    setExpandedId(null);
    setSelectedCropId(null);
    setIsSaved(false);

    try {
      const recommendations = await simulateCropPlanning(form);
      setResults(recommendations);
      setSelectedCropId(recommendations[0]?.id ?? null);
    } catch {
      toast.error(t("cropPlanning.analyzeFailed"));
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSavePlan = () => {
    if (!results || !selectedCropId) return;
    const chosen = results.find((r) => r.id === selectedCropId);
    if (!chosen) return;

    const newPlan: SavedCropPlan = {
      id: `plan-${Date.now()}`,
      createdAt: new Date().toISOString(),
      locationId: form.locationId,
      landSize: form.landSize,
      landUnit: form.landUnit,
      season: form.season,
      chosenCrop: chosen.cropName,
      estimatedProfit: chosen.estimatedProfit,
    };

    setSavedPlans((prev) => [newPlan, ...prev]);
    setIsSaved(true);
    toast.success(t("cropPlanning.planSaved"));
  };

  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
            <Sprout className="h-5 w-5 text-krishi-canopy dark:text-krishi-sprout" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
              {t("pages.cropPlanning")}
            </h1>
            <p className="mt-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70 md:text-base">
              {t("pages.cropPlanningDesc")}
            </p>
          </div>
        </div>

        <CropPlanningSteps currentStep={currentStep} />
      </header>

      <CropPlanningForm
        value={form}
        onChange={setForm}
        onSubmit={handleAnalyze}
        disabled={isAnalyzing}
        error={formError}
      />

      {isAnalyzing && <CropPlanningLoader />}

      {showEmpty && <CropPlanningEmptyState />}

      {results && !isAnalyzing && (
        <section className="space-y-4" aria-labelledby="results-heading">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2
              id="results-heading"
              className="flex items-center gap-2 text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text"
            >
              <BarChart3 className="h-5 w-5 text-krishi-leaf" aria-hidden />
              {t("cropPlanning.resultsTitle")}
            </h2>
            <Button
              type="button"
              variant={compareMode ? "default" : "outline"}
              onClick={() => setCompareMode((v) => !v)}
              className="min-h-[44px]"
            >
              <GitCompare className="h-4 w-4" aria-hidden />
              {compareMode ? t("cropPlanning.showCards") : t("cropPlanning.compare")}
            </Button>
          </div>

          {compareMode ? (
            <CropComparisonView crops={results} />
          ) : (
            <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
              {results.map((crop, index) => (
                <CropRecommendationCard
                  key={crop.id}
                  crop={crop}
                  isBestMatch={index === 0}
                  isSelected={selectedCropId === crop.id}
                  isExpanded={expandedId === crop.id}
                  onSelect={() => setSelectedCropId(crop.id)}
                  onToggleExpand={() =>
                    setExpandedId((id) => (id === crop.id ? null : crop.id))
                  }
                />
              ))}
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              type="button"
              size="lg"
              className="min-h-[44px] w-full sm:w-auto"
              onClick={handleSavePlan}
              disabled={isSaved || !selectedCropId}
            >
              <Save className="h-4 w-4" aria-hidden />
              {isSaved ? t("cropPlanning.planSaved") : t("cropPlanning.savePlan")}
            </Button>
            {selectedCropId && (
              <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("cropPlanning.saveHint")}{" "}
                <span className="font-medium text-krishi-ink dark:text-krishi-dark-text">
                  {lang === "bn"
                    ? results.find((r) => r.id === selectedCropId)?.cropName.bn
                    : results.find((r) => r.id === selectedCropId)?.cropName.en}
                </span>
              </p>
            )}
          </div>
        </section>
      )}

      <section className="space-y-3" aria-labelledby="history-heading">
        <h2
          id="history-heading"
          className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text"
        >
          {t("cropPlanning.previousPlans")}
        </h2>
        <CropPlanningHistory plans={savedPlans} />
      </section>
    </div>
  );
}
