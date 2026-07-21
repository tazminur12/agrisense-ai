"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { Camera, ImagePlus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CropStage } from "@/components/farms/farms-data";
import { CROP_STAGES, CROP_STAGE_KEYS } from "@/components/farms/journal/farm-journal-utils";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export interface JournalComposerValues {
  imageUrl: string;
  imageFile?: File;
  caption: string;
  cropStage: CropStage;
}

interface JournalComposerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPost: (values: JournalComposerValues) => void;
}

export function JournalComposerDialog({
  open,
  onOpenChange,
  onPost,
}: JournalComposerDialogProps) {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");
  const [cropStage, setCropStage] = useState<CropStage>("growth");

  const reset = useCallback(() => {
    if (imagePreview?.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
    setImageFile(null);
    setCaption("");
    setCropStage("growth");
  }, [imagePreview]);

  const handleOpenChange = (next: boolean) => {
    if (!next) reset();
    onOpenChange(next);
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    if (imagePreview?.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
    setImagePreview(URL.createObjectURL(file));
    setImageFile(file);
  };

  const handlePost = () => {
    if (!imagePreview) return;
    onPost({
      imageUrl: imagePreview,
      imageFile: imageFile ?? undefined,
      caption,
      cropStage,
    });
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent closeLabel={t("common.cancel")} className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t("journal.composerTitle")}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {imagePreview ? (
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <Image
                src={imagePreview}
                alt={t("journal.previewAlt")}
                fill
                className="object-cover"
                unoptimized={imagePreview.startsWith("blob:")}
              />
              <Button
                type="button"
                variant="secondary"
                size="icon"
                className="absolute right-2 top-2 h-8 w-8"
                onClick={() => {
                  if (imagePreview.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
                  setImagePreview(null);
                }}
                aria-label={t("journal.removePhoto")}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                  e.target.value = "";
                }}
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                  e.target.value = "";
                }}
              />
              <Button
                type="button"
                variant="outline"
                className="min-h-[44px] flex-1 gap-2"
                onClick={() => cameraInputRef.current?.click()}
              >
                <Camera className="h-4 w-4" aria-hidden />
                {t("journal.takePhoto")}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="min-h-[44px] flex-1 gap-2"
                onClick={() => fileInputRef.current?.click()}
              >
                <ImagePlus className="h-4 w-4" aria-hidden />
                {t("journal.uploadPhoto")}
              </Button>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="journal-caption">{t("journal.captionLabel")}</Label>
            <Textarea
              id="journal-caption"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder={t("journal.captionPlaceholder")}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="journal-stage">{t("journal.cropStage")}</Label>
            <Select
              value={cropStage}
              onValueChange={(v) => setCropStage(v as CropStage)}
            >
              <SelectTrigger id="journal-stage">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CROP_STAGES.map((stage) => (
                  <SelectItem key={stage} value={stage}>
                    {t(CROP_STAGE_KEYS[stage])}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            type="button"
            className="min-h-[44px] w-full"
            disabled={!imagePreview}
            onClick={handlePost}
          >
            {t("journal.post")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface JournalUploadBarProps {
  onOpenComposer: () => void;
  compareMode: boolean;
  onToggleCompare: () => void;
  compareSelectionCount: number;
  onViewCompare?: () => void;
}

export function JournalUploadBar({
  onOpenComposer,
  compareMode,
  onToggleCompare,
  compareSelectionCount,
  onViewCompare,
}: JournalUploadBarProps) {
  const { t } = useLanguage();

  return (
    <div
      className={cn(
        "sticky top-0 z-10 -mx-1 mb-4 flex flex-col gap-2 rounded-xl border border-krishi-mist bg-krishi-rice/95 p-3 backdrop-blur-sm",
        "dark:border-krishi-dark-border dark:bg-krishi-dark-bg/95 sm:flex-row sm:items-center sm:justify-between"
      )}
    >
      <Button
        type="button"
        size="lg"
        className="min-h-[48px] w-full gap-2 sm:w-auto sm:flex-1"
        onClick={onOpenComposer}
      >
        <Camera className="h-5 w-5" aria-hidden />
        {t("journal.addPhoto")}
      </Button>

      <div className="flex gap-2">
        <Button
          type="button"
          variant={compareMode ? "default" : "outline"}
          className="min-h-[44px] flex-1 sm:flex-none"
          onClick={onToggleCompare}
        >
          {t("journal.compare")}
        </Button>
        {compareMode && compareSelectionCount === 2 && (
          <Button
            type="button"
            variant="secondary"
            className="min-h-[44px] flex-1 sm:flex-none"
            onClick={onViewCompare}
          >
            {t("journal.viewCompare")}
          </Button>
        )}
      </div>
    </div>
  );
}
