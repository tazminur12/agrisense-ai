"use client";

import { useCallback, useEffect, useState } from "react";
import { Microscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ImageUploadSection } from "@/components/disease-detection/ImageUploadSection";
import { AnalyzingOverlay } from "@/components/disease-detection/AnalyzingOverlay";
import { AnalysisResultCard } from "@/components/disease-detection/AnalysisResultCard";
import { DiseaseHistorySection } from "@/components/disease-detection/DiseaseHistorySection";
import { OfflineQueuePanel } from "@/components/disease-detection/OfflineQueuePanel";
import {
  ALL_CROPS,
  mockFarms,
  mockHistoryReports,
  type DiseaseHistoryReport,
  type MockFarm,
} from "@/components/disease-detection/disease-detection-data";
import {
  analyzeDiseaseImage,
  DiseaseAnalysisError,
  type DiseaseAnalysisResponse,
} from "@/lib/disease/analyze";
import {
  isCropSupportedByModel,
  isCropComingSoon,
} from "@/lib/disease/crop-mapping";
import {
  fetchDiseaseReports,
  saveDiseaseReport,
} from "@/lib/disease/client";
import { fetchFarmsFromApi } from "@/lib/farms/client";
import { isNetworkFailure, isProbablyOffline } from "@/lib/offline/upload-queue";
import { isBackendConfigured } from "@/lib/platform-demo";
import { useDiseaseUploadQueue } from "@/hooks/useDiseaseUploadQueue";
import { useLanguage } from "@/hooks/useLanguage";
import { toast } from "sonner";

function farmsToDiseaseFarms(
  farms: Array<{ id: string; name: string; currentCropBn: string; currentCropEn: string }>
): MockFarm[] {
  return farms.map((farm) => {
    const matched = ALL_CROPS.find(
      (crop) =>
        crop.nameBn === farm.currentCropBn ||
        crop.nameEn === farm.currentCropEn ||
        farm.currentCropBn.includes(crop.nameBn) ||
        farm.currentCropEn.toLowerCase().includes(crop.nameEn.toLowerCase())
    );

    const preferred = matched
      ? [matched, ...ALL_CROPS.filter((c) => c.id !== matched.id)]
      : ALL_CROPS;

    return {
      id: farm.id,
      nameBn: farm.name,
      nameEn: farm.name,
      crops: preferred,
    };
  });
}

export default function DiseaseDetectionPage() {
  const { t } = useLanguage();
  const usingApi = isBackendConfigured();
  const {
    online,
    items: queueItems,
    syncing: queueSyncing,
    queueForLater,
    syncNow,
    removeItem,
  } = useDiseaseUploadQueue();

  const [farms, setFarms] = useState<MockFarm[]>(usingApi ? [] : mockFarms);
  const [loading, setLoading] = useState(usingApi);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [farmId, setFarmId] = useState("");
  const [cropId, setCropId] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DiseaseAnalysisResponse | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [history, setHistory] = useState<DiseaseHistoryReport[]>(
    usingApi ? [] : mockHistoryReports
  );

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!usingApi) {
        setFarmId(mockFarms[0]?.id ?? "");
        setCropId(mockFarms[0]?.crops[0]?.id ?? "");
        return;
      }

      setLoading(true);
      try {
        const [apiFarms, reports] = await Promise.all([
          fetchFarmsFromApi(),
          fetchDiseaseReports(),
        ]);
        if (cancelled) return;

        const mapped = farmsToDiseaseFarms(apiFarms);
        setFarms(mapped);
        setHistory(reports);

        const first = mapped[0];
        setFarmId(first?.id ?? "");
        setCropId(first?.crops[0]?.id ?? ALL_CROPS[0]?.id ?? "");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [usingApi]);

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

  const clearSelectedImage = useCallback(() => {
    setImageFile(null);
    setImagePreview((prev) => {
      if (prev?.startsWith("blob:")) URL.revokeObjectURL(prev);
      return null;
    });
  }, []);

  const enqueueCurrentImage = async () => {
    if (!imageFile || !cropId) return;
    await queueForLater({
      file: imageFile,
      cropId,
      farmId: farmId || "unassigned",
    });
    clearSelectedImage();
    setResult(null);
    setIsSaved(false);
  };

  const handleAnalyze = async () => {
    if (!imageFile) return;

    if (isProbablyOffline() || !online) {
      await enqueueCurrentImage();
      return;
    }

    setIsAnalyzing(true);
    setResult(null);
    setIsSaved(false);

    try {
      const analysis = await analyzeDiseaseImage(imageFile, cropId);
      setResult(analysis);
    } catch (error) {
      if (isNetworkFailure(error)) {
        await enqueueCurrentImage();
        return;
      }
      if (error instanceof DiseaseAnalysisError) {
        const messageKey =
          error.code === "CROP_NOT_SUPPORTED"
            ? "diseaseDetection.cropNotSupported"
            : error.code === "OPENAI_NOT_CONFIGURED"
              ? "diseaseDetection.openaiNotConfigured"
              : "diseaseDetection.analyzeFailed";
        toast.error(t(messageKey));
      } else {
        toast.error(t("diseaseDetection.analyzeFailed"));
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveReport = async () => {
    if (!result || !farmId || !cropId) return;

    const farm = farms.find((f) => f.id === farmId);
    const crop =
      farm?.crops.find((c) => c.id === cropId) ??
      ALL_CROPS.find((c) => c.id === cropId);
    if (!farm || !crop) return;

    setSaving(true);
    try {
      if (usingApi) {
        const saved = await saveDiseaseReport({
          imageFile,
          farmId: farm.id,
          cropId: crop.id,
          cropNameBn: crop.nameBn,
          cropNameEn: crop.nameEn,
          result,
          meta: result.meta,
        });

        if (!saved) {
          toast.error(t("auth.toastError"));
          return;
        }

        setHistory((prev) => [saved, ...prev]);
        setIsSaved(true);
        toast.success(t("diseaseDetection.reportSaved"));
        return;
      }

      if (!imagePreview) return;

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
        diseaseName: result.diseaseName,
        confidence: result.confidence,
        cause: result.cause,
        treatment: result.treatment,
        pesticide: result.pesticide,
      };

      setHistory((prev) => [newReport, ...prev]);
      setIsSaved(true);
      toast.success(t("diseaseDetection.reportSaved"));
    } finally {
      setSaving(false);
    }
  };

  const cropSupported = isCropSupportedByModel(cropId);
  const cropComingSoon = isCropComingSoon(cropId);
  const canAnalyze = !!imageFile && !!cropId && !isAnalyzing && cropSupported;

  if (loading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-16 w-full max-w-lg" />
        <Skeleton className="h-72 w-full rounded-2xl" />
        <Skeleton className="h-48 w-full rounded-2xl" />
      </div>
    );
  }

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

      <OfflineQueuePanel
        items={queueItems}
        online={online}
        syncing={queueSyncing}
        onSync={() => void syncNow()}
        onRemove={(id) => void removeItem(id)}
      />

      {farms.length === 0 ? (
        <div className="rounded-2xl border border-krishi-sun/40 bg-krishi-sun/10 px-4 py-3 text-sm dark:border-krishi-sun/25 dark:bg-krishi-sun/5">
          {t("diseaseDetection.noFarmsHint")}
        </div>
      ) : (
        <div className="space-y-6">
          <ImageUploadSection
            farms={farms}
            imagePreview={imagePreview}
            onImageSelect={handleImageSelect}
            onImageRemove={handleImageRemove}
            farmId={farmId}
            cropId={cropId}
            onFarmChange={(id) => {
              setFarmId(id);
              const farm = farms.find((f) => f.id === id);
              if (farm?.crops[0]) setCropId(farm.crops[0].id);
            }}
            onCropChange={setCropId}
            disabled={isAnalyzing || saving}
          />

          {(cropComingSoon || (!cropSupported && cropId)) && (
            <div className="flex items-start gap-3 rounded-xl border border-krishi-sun/40 bg-krishi-sun/10 px-4 py-3 text-sm dark:border-krishi-sun/25 dark:bg-krishi-sun/5">
              <span className="mt-0.5 text-krishi-sun">⚠</span>
              <p className="text-krishi-ink/80 dark:text-krishi-dark-text/70">
                {t("diseaseDetection.cropComingSoon")}
              </p>
            </div>
          )}

          {!online && imageFile && cropSupported ? (
            <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("diseaseDetection.analyzeWhenOnline")}
            </p>
          ) : null}

          {!isAnalyzing && cropSupported && (
            <Button
              type="button"
              size="lg"
              className="w-full sm:w-auto sm:min-w-[200px]"
              disabled={!canAnalyze}
              onClick={() => void handleAnalyze()}
            >
              <Microscope className="h-5 w-5" />
              {!online
                ? t("diseaseDetection.queueOffline")
                : t("diseaseDetection.analyze")}
            </Button>
          )}

          {isAnalyzing && <AnalyzingOverlay imagePreview={imagePreview} />}

          {result && !isAnalyzing && (
            <AnalysisResultCard
              result={result}
              onSave={() => void handleSaveReport()}
              isSaved={isSaved}
              saving={saving}
            />
          )}
        </div>
      )}

      <DiseaseHistorySection
        reports={history}
        farms={farms.map((farm) => ({
          id: farm.id,
          nameBn: farm.nameBn,
          nameEn: farm.nameEn,
        }))}
      />
    </div>
  );
}
