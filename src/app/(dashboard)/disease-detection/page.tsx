"use client";

import { useCallback, useEffect, useState } from "react";
import { Microscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImageUploadSection } from "@/components/disease-detection/ImageUploadSection";
import { AnalyzingOverlay } from "@/components/disease-detection/AnalyzingOverlay";
import { AnalysisResultCard } from "@/components/disease-detection/AnalysisResultCard";
import { DiseaseHistorySection } from "@/components/disease-detection/DiseaseHistorySection";
import {
  mockFarms,
  mockHistoryReports,
  simulateDiseaseAnalysis,
  type DiseaseAnalysisResult,
  type DiseaseHistoryReport,
} from "@/components/disease-detection/disease-detection-data";
import { useLanguage } from "@/hooks/useLanguage";
import { toast } from "sonner";

export default function DiseaseDetectionPage() {
  const { t } = useLanguage();

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [farmId, setFarmId] = useState(mockFarms[0]?.id ?? "");
  const [cropId, setCropId] = useState(mockFarms[0]?.crops[0]?.id ?? "");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DiseaseAnalysisResult | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [history, setHistory] = useState<DiseaseHistoryReport[]>(mockHistoryReports);

  useEffect(() => {
    return () => {
      if (imagePreview?.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleImageSelect = useCallback((file: File, previewUrl: string) => {
    setImageFile(file);
    setImagePreview((prev) => {
      if (prev?.startsWith("blob:")) URL.revokeObjectURL(prev);
      return previewUrl;
    });
    setResult(null);
    setIsSaved(false);
  }, []);

  const handleImageRemove = useCallback(() => {
    setImageFile(null);
    setImagePreview((prev) => {
      if (prev?.startsWith("blob:")) URL.revokeObjectURL(prev);
      return null;
    });
    setResult(null);
    setIsSaved(false);
  }, []);

  const handleAnalyze = async () => {
    if (!imageFile) return;
    setIsAnalyzing(true);
    setResult(null);
    setIsSaved(false);

    try {
      const analysis = await simulateDiseaseAnalysis();
      setResult(analysis);
    } catch {
      toast.error(t("diseaseDetection.analyzeFailed"));
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveReport = () => {
    if (!result || !imagePreview || !farmId || !cropId) return;

    const farm = mockFarms.find((f) => f.id === farmId);
    const crop = farm?.crops.find((c) => c.id === cropId);
    if (!farm || !crop) return;

    const newReport: DiseaseHistoryReport = {
      id: `hist-${Date.now()}`,
      imageUrl: imagePreview,
      farmId: farm.id,
      farmNameBn: farm.nameBn,
      farmNameEn: farm.nameEn,
      cropId: crop.id,
      cropNameBn: crop.nameBn,
      cropNameEn: crop.nameEn,
      detectedAt: new Date().toISOString(),
      ...result,
    };

    setHistory((prev) => [newReport, ...prev]);
    setIsSaved(true);
    toast.success(t("diseaseDetection.reportSaved"));
  };

  const canAnalyze = !!imageFile && !!farmId && !!cropId && !isAnalyzing;

  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
            <Microscope className="h-5 w-5 text-krishi-canopy dark:text-krishi-sprout" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
              {t("pages.diseaseDetection")}
            </h1>
            <p className="mt-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70 md:text-base">
              {t("pages.diseaseDetectionDesc")}
            </p>
          </div>
        </div>
      </header>

      <div className="space-y-6">
        <ImageUploadSection
          imagePreview={imagePreview}
          onImageSelect={handleImageSelect}
          onImageRemove={handleImageRemove}
          farmId={farmId}
          cropId={cropId}
          onFarmChange={setFarmId}
          onCropChange={setCropId}
          disabled={isAnalyzing}
        />

        {!isAnalyzing && (
          <Button
            type="button"
            size="lg"
            className="w-full sm:w-auto sm:min-w-[200px]"
            disabled={!canAnalyze}
            onClick={handleAnalyze}
          >
            <Microscope className="h-5 w-5" />
            {t("diseaseDetection.analyze")}
          </Button>
        )}

        {isAnalyzing && <AnalyzingOverlay imagePreview={imagePreview} />}

        {result && !isAnalyzing && (
          <AnalysisResultCard
            result={result}
            onSave={handleSaveReport}
            isSaved={isSaved}
          />
        )}
      </div>

      <DiseaseHistorySection reports={history} />
    </div>
  );
}
