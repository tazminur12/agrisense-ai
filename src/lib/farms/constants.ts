export const DEFAULT_FARM_THUMBNAIL =
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=240&fit=crop";

export function toDateString(value: Date): string {
  return value.toISOString().split("T")[0]!;
}
