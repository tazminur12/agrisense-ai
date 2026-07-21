"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ImagePlus,
  Microscope,
  Upload,
} from "lucide-react";
import type { DiseaseAnalysisResult } from "@/components/disease-detection/disease-detection-data";
import { AnalyzingOverlay } from "@/components/disease-detection/AnalyzingOverlay";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { demoSamples, demoSupportedCrops } from "@/components/demo/demo-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/hooks/useLanguage";
import {
  analyzeDiseaseImage,
  DiseaseAnalysisError,
} from "@/lib/disease/analyze";
import { cn } from "@/lib/utils";

type DemoState = "idle" | "analyzing" | "result" | "error";

export function LiveDemoPageContent() {
  const { t, lang } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeSampleId, setActiveSampleId] = useState(demoSamples[0]?.id ?? "");
  const [selectedCropId, setSelectedCropId] = useState("crop-3");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [state, setState] = useState<DemoState>("idle");
  const [result, setResult] = useState<DiseaseAnalysisResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const activeSample = demoSamples.find((s) => s.id === activeSampleId);

  const showResult = useCallback((analysis: DiseaseAnalysisResult, imageUrl: string) => {
    setPreviewUrl(imageUrl);
    setResult(analysis);
    setState("result");
    setErrorMessage(null);
  }, []);

  function runSampleDemo(sampleId: string) {
    const sample = demoSamples.find((s) => s.id === sampleId);
    if (!sample) return;

    setActiveSampleId(sampleId);
    setSelectedCropId(sample.cropId);
    setState("analyzing");
    setErrorMessage(null);

    window.setTimeout(() => {
      showResult(sample.result, sample.image);
    }, 1400);
  }

  async function handleFileChange(file: File | null) {
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    setState("analyzing");
    setErrorMessage(null);

    try {
      const analysis = await analyzeDiseaseImage(file, selectedCropId);
      showResult(analysis, objectUrl);
    } catch (error) {
      setState("error");
      if (error instanceof DiseaseAnalysisError) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage(t("demoPage.errorGeneric"));
      }
    }
  }

  const diseaseName = result
    ? lang === "bn"
      ? result.diseaseName.bn
      : result.diseaseName.en
    : "";

  return (
    <main className="flex flex-1 flex-col">
      <section className="relative overflow-hidden px-4 pb-8 pt-10 sm:px-6 sm:pb-12 sm:pt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(63,140,95,0.14)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(244,185,66,0.1)_0%,transparent_45%)]"
        />
        <div className="relative mx-auto max-w-7xl text-center">
          <ScrollReveal>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-krishi-leaf/20 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-krishi-leaf backdrop-blur-sm dark:border-krishi-sprout/25 dark:bg-krishi-dark-surface/70 dark:text-krishi-sprout">
              <Microscope className="h-3.5 w-3.5" />
              {t("demoPage.heroBadge")}
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl">
              {t("demoPage.title")}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
              {t("demoPage.subtitle")}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-10">
            <LandingSectionHeader
              badge={t("demoPage.samplesBadge")}
              title={t("demoPage.samplesTitle")}
              subtitle={t("demoPage.samplesSubtitle")}
            />
          </ScrollReveal>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <ScrollReveal>
              <div className="space-y-6">
                <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                  {demoSamples.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => runSampleDemo(sample.id)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border p-3 text-left transition-all",
                        activeSampleId === sample.id
                          ? "border-krishi-canopy bg-krishi-canopy/8 shadow-sm dark:border-krishi-leaf dark:bg-krishi-leaf/10"
                          : "border-krishi-mist hover:border-krishi-leaf/40 dark:border-krishi-dark-border"
                      )}
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={sample.image}
                          alt={t(sample.labelKey)}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                          {t(sample.labelKey)}
                        </p>
                        <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                          {t(sample.cropNameKey)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl border border-krishi-mist/80 bg-white p-5 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                  <h3 className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                    {t("demoPage.uploadTitle")}
                  </h3>
                  <p className="mt-1 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                    {t("demoPage.uploadSubtitle")}
                  </p>

                  <div className="mt-4 space-y-3">
                    <div>
                      <Label htmlFor="demo-crop">{t("demoPage.cropLabel")}</Label>
                      <Select value={selectedCropId} onValueChange={setSelectedCropId}>
                        <SelectTrigger id="demo-crop" className="mt-1.5">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {demoSupportedCrops.map((crop) => (
                            <SelectItem key={crop.id} value={crop.id}>
                              {t(crop.nameKey)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full gap-2"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload className="h-4 w-4" />
                      {t("demoPage.uploadButton")}
                    </Button>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <div className="rounded-3xl border border-krishi-mist/80 bg-white p-5 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-6">
                {state === "analyzing" ? (
                  <AnalyzingOverlay imagePreview={previewUrl} />
                ) : state === "result" && result ? (
                  <div className="space-y-5">
                    {previewUrl ? (
                      <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                        <Image
                          src={previewUrl}
                          alt={t("demoPage.resultImageAlt")}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 560px"
                          unoptimized={previewUrl.startsWith("blob:")}
                        />
                      </div>
                    ) : null}

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge className="bg-krishi-canopy text-white hover:bg-krishi-canopy">
                          {diseaseName}
                        </Badge>
                        <Badge variant="outline" className="font-data">
                          {Math.round(result.confidence * 100)}% {t("demoPage.confidence")}
                        </Badge>
                      </div>
                      <h3 className="mt-4 text-xl font-bold text-krishi-ink dark:text-krishi-dark-text">
                        {t("demoPage.treatmentTitle")}
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {(lang === "bn" ? result.treatment.bn : result.treatment.en).map(
                          (step) => (
                            <li
                              key={step}
                              className="flex items-start gap-2 text-sm text-krishi-ink/80 dark:text-krishi-dark-text/80"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-krishi-leaf" />
                              {step}
                            </li>
                          )
                        )}
                      </ul>
                      <p className="mt-4 rounded-xl bg-krishi-mist/40 p-4 text-sm leading-relaxed text-krishi-ink/75 dark:bg-krishi-dark-bg/50 dark:text-krishi-dark-text/75">
                        <span className="font-semibold">{t("demoPage.pesticideLabel")}: </span>
                        {lang === "bn" ? result.pesticide.bn : result.pesticide.en}
                      </p>
                    </div>
                  </div>
                ) : state === "error" ? (
                  <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
                    <p className="text-base font-medium text-[#C44536]">{errorMessage}</p>
                    <p className="mt-2 max-w-sm text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                      {t("demoPage.errorHint")}
                    </p>
                    {activeSample ? (
                      <Button
                        className="mt-6"
                        variant="outline"
                        onClick={() => runSampleDemo(activeSample.id)}
                      >
                        {t("demoPage.trySample")}
                      </Button>
                    ) : null}
                  </div>
                ) : (
                  <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                      <ImagePlus className="h-8 w-8" />
                    </div>
                    <p className="mt-4 max-w-sm text-base text-krishi-ink/70 dark:text-krishi-dark-text/70">
                      {t("demoPage.emptyState")}
                    </p>
                    <Button
                      className="mt-6 gap-2 bg-krishi-canopy hover:bg-krishi-leaf"
                      onClick={() => activeSample && runSampleDemo(activeSample.id)}
                    >
                      {t("demoPage.runSample")}
                    </Button>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal className="mt-12 text-center">
            <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("demoPage.disclaimer")}
            </p>
            <Button size="lg" asChild className="mt-6 gap-2 bg-krishi-canopy hover:bg-krishi-leaf">
              <Link href="/register">
                {t("demoPage.cta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}

