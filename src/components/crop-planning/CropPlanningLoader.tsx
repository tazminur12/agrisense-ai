"use client";

import { Sprout } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function CropPlanningLoader() {
  const { t } = useLanguage();

  return (
    <Card className="overflow-hidden">
      <CardContent className="flex min-h-[200px] flex-col items-center justify-center gap-4 p-8">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <span
            className={cn(
              "absolute inset-0 rounded-full border-2 border-krishi-sprout/30",
              "animate-ping motion-reduce:animate-none"
            )}
            aria-hidden
          />
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-krishi-sprout/15 dark:bg-krishi-leaf/15">
            <Sprout
              className="h-7 w-7 animate-bounce text-krishi-leaf motion-reduce:animate-none"
              aria-hidden
            />
          </div>
        </div>
        <p className="text-center text-base font-medium text-krishi-ink dark:text-krishi-dark-text">
          {t("cropPlanning.analyzing")}
        </p>
        <div
          className="h-1.5 w-48 overflow-hidden rounded-full bg-krishi-mist dark:bg-krishi-dark-border"
          aria-hidden
        >
          <div className="h-full w-1/3 animate-[scan_1.5s_ease-in-out_infinite] rounded-full bg-krishi-sprout motion-reduce:animate-none" />
        </div>
      </CardContent>
    </Card>
  );
}
