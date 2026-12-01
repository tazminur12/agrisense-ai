import { MEDIA } from "@/lib/images/cdn";

export const DEFAULT_FARM_THUMBNAIL = MEDIA.farmThumb(400);

export function toDateString(value: Date): string {
  return value.toISOString().split("T")[0]!;
}
