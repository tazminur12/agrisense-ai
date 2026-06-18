"use client";

import { Badge } from "@/components/ui/badge";
import type { CropStage } from "@/components/farms/farms-data";
import { CROP_STAGE_COLORS, CROP_STAGE_DOTS, CROP_STAGE_KEYS } from "@/components/farms/journal/farm-journal-utils";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface CropStageBadgeProps {
  stage: CropStage;
  showDot?: boolean;
  className?: string;
}

export function CropStageBadge({
  stage,
  showDot = true,
  className,
}: CropStageBadgeProps) {
  const { t } = useLanguage();

  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 border-transparent text-xs font-medium",
        CROP_STAGE_COLORS[stage],
        className
      )}
    >
      {showDot && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full", CROP_STAGE_DOTS[stage])}
          aria-hidden
        />
      )}
      {t(CROP_STAGE_KEYS[stage])}
    </Badge>
  );
}
