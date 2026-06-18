"use client";

import { Leaf } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface AnalyzingOverlayProps {
  imagePreview: string | null;
}

export function AnalyzingOverlay({ imagePreview }: AnalyzingOverlayProps) {
  const { t } = useLanguage();

  return (
    <Card className="overflow-hidden">
      <CardContent className="relative p-0">
        {imagePreview && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: `url(${imagePreview})` }}
            aria-hidden
          />
        )}
        <div className="relative flex min-h-[220px] flex-col items-center justify-center gap-4 p-8">
          <div className="relative flex h-16 w-16 items-center justify-center">
            <span
              className={cn(
                "absolute inset-0 rounded-full border-2 border-krishi-leaf/30",
                "animate-ping motion-reduce:animate-none"
              )}
              aria-hidden
            />
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
              <Leaf
                className="h-7 w-7 animate-pulse text-krishi-leaf motion-reduce:animate-none"
                aria-hidden
              />
            </div>
          </div>
          <p className="text-center text-base font-medium text-krishi-ink dark:text-krishi-dark-text">
            {t("diseaseDetection.analyzing")}
          </p>
          <div
            className="h-1 w-48 overflow-hidden rounded-full bg-krishi-mist dark:bg-krishi-dark-border"
            aria-hidden
          >
            <div className="h-full w-1/3 animate-[scan_1.5s_ease-in-out_infinite] rounded-full bg-krishi-leaf motion-reduce:animate-none" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
