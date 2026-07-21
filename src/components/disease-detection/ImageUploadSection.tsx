"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { Camera, ImagePlus, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { ALL_CROPS, type MockFarm } from "@/components/disease-detection/disease-detection-data";
import { cn } from "@/lib/utils";

interface ImageUploadSectionProps {
  farms: MockFarm[];
  imagePreview: string | null;
  onImageSelect: (file: File, previewUrl: string) => void;
  onImageRemove: () => void;
  farmId: string;
  cropId: string;
  onFarmChange: (farmId: string) => void;
  onCropChange: (cropId: string) => void;
  disabled?: boolean;
}

export function ImageUploadSection({
  farms,
  imagePreview,
  onImageSelect,
  onImageRemove,
  farmId,
  cropId,
  onFarmChange,
  onCropChange,
  disabled,
}: ImageUploadSectionProps) {
  const { lang, t } = useLanguage();
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const selectedFarm = farms.find((f) => f.id === farmId);
  const crops = selectedFarm ? selectedFarm.crops : ALL_CROPS;

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const previewUrl = URL.createObjectURL(file);
      onImageSelect(file, previewUrl);
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (disabled) return;
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [disabled, handleFile]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = "";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base md:text-lg">
          {t("diseaseDetection.uploadTitle")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {!imagePreview ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              if (!disabled) setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={cn(
              "flex min-h-[200px] flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed p-6 transition-colors",
              isDragging
                ? "border-krishi-leaf bg-krishi-leaf/5"
                : "border-krishi-mist dark:border-krishi-dark-border",
              disabled && "pointer-events-none opacity-50"
            )}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
              <ImagePlus className="h-7 w-7 text-krishi-canopy dark:text-krishi-sprout" />
            </div>
            <p className="text-center text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
              {t("diseaseDetection.dragDrop")}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button
                type="button"
                size="lg"
                onClick={() => fileInputRef.current?.click()}
                disabled={disabled}
              >
                <ImagePlus className="h-5 w-5" />
                {t("diseaseDetection.uploadImage")}
              </Button>
              <Button
                type="button"
                size="lg"
                variant="secondary"
                onClick={() => cameraInputRef.current?.click()}
                disabled={disabled}
              >
                <Camera className="h-5 w-5" />
                {t("diseaseDetection.takePhoto")}
              </Button>
            </div>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-xl border border-krishi-mist dark:border-krishi-dark-border">
            <div className="relative aspect-[4/3] w-full max-h-[320px]">
              <Image
                src={imagePreview}
                alt={t("diseaseDetection.previewAlt")}
                fill
                className="object-contain bg-krishi-mist/30 dark:bg-krishi-dark-border/30"
                unoptimized
              />
            </div>
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="absolute right-3 top-3 h-10 w-10 rounded-full shadow-sm"
              onClick={onImageRemove}
              disabled={disabled}
              aria-label={t("diseaseDetection.removeImage")}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={handleInputChange}
          disabled={disabled}
          aria-label={t("diseaseDetection.uploadImage")}
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="sr-only"
          onChange={handleInputChange}
          disabled={disabled}
          aria-label={t("diseaseDetection.takePhoto")}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="farm-select">{t("diseaseDetection.selectFarm")}</Label>
            <Select
              value={farmId}
              onValueChange={(value) => {
                onFarmChange(value);
                const farm = farms.find((f) => f.id === value);
                if (farm?.crops[0]) onCropChange(farm.crops[0].id);
              }}
              disabled={disabled}
            >
              <SelectTrigger id="farm-select">
                <SelectValue placeholder={t("diseaseDetection.selectFarm")} />
              </SelectTrigger>
              <SelectContent>
                {farms.map((farm) => (
                  <SelectItem key={farm.id} value={farm.id}>
                    {lang === "bn" ? farm.nameBn : farm.nameEn}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="crop-select">{t("diseaseDetection.selectCrop")}</Label>
            <Select
              value={cropId}
              onValueChange={onCropChange}
              disabled={disabled}
            >
              <SelectTrigger id="crop-select">
                <SelectValue placeholder={t("diseaseDetection.selectCrop")} />
              </SelectTrigger>
              <SelectContent>
                {crops.map((crop) => (
                  <SelectItem key={crop.id} value={crop.id}>
                    {lang === "bn" ? crop.nameBn : crop.nameEn}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
