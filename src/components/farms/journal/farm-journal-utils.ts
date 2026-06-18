import type { CropStage, Farm, FarmJournalEntry } from "@/components/farms/farms-data";
import { mockHistoryReports } from "@/components/disease-detection/disease-detection-data";
import type { TranslationKey } from "@/lib/translations";
import { formatMonthYear } from "@/lib/format-date";
import type { Language } from "@/types";

export const CROP_STAGES: CropStage[] = [
  "seedling",
  "growth",
  "flowering",
  "harvest",
];

export const CROP_STAGE_KEYS: Record<CropStage, TranslationKey> = {
  seedling: "journal.stageSeedling",
  growth: "journal.stageGrowth",
  flowering: "journal.stageFlowering",
  harvest: "journal.stageHarvest",
};

export const CROP_STAGE_COLORS: Record<CropStage, string> = {
  seedling: "bg-krishi-sprout text-krishi-canopy dark:text-krishi-dark-bg",
  growth: "bg-krishi-leaf/25 text-krishi-canopy dark:text-krishi-sprout",
  flowering: "bg-krishi-canopy/15 text-krishi-canopy dark:text-krishi-sprout",
  harvest: "bg-krishi-sun/30 text-krishi-soil dark:text-krishi-sun",
};

export const CROP_STAGE_DOTS: Record<CropStage, string> = {
  seedling: "bg-krishi-sprout",
  growth: "bg-krishi-leaf",
  flowering: "bg-krishi-canopy dark:bg-krishi-leaf",
  harvest: "bg-krishi-sun",
};

export function groupEntriesByMonth(
  entries: FarmJournalEntry[],
  lang: Language
): { monthKey: string; label: string; entries: FarmJournalEntry[] }[] {
  const sorted = [...entries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const groups = new Map<string, FarmJournalEntry[]>();

  for (const entry of sorted) {
    const d = new Date(entry.date);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    const existing = groups.get(key) ?? [];
    existing.push(entry);
    groups.set(key, existing);
  }

  return Array.from(groups.entries()).map(([monthKey, monthEntries]) => ({
    monthKey,
    label: formatMonthYear(monthEntries[0]!.date, lang),
    entries: monthEntries,
  }));
}

export function resolveDiseaseLink(
  farm: Farm,
  entry: FarmJournalEntry
) {
  if (!entry.linkedDiseaseReportId) return null;

  const reportId = entry.linkedDiseaseReportId;

  const farmReport = farm.diseaseReports.find((r) => r.id === reportId);

  const histReport = mockHistoryReports.find(
    (r) =>
      r.farmId === farm.id &&
      (r.id === reportId || r.id === `hist-${reportId.replace("dr-", "")}`)
  );

  if (histReport) return histReport;
  if (farmReport) {
    return {
      diseaseName: {
        bn: farmReport.diseaseBn,
        en: farmReport.diseaseEn,
      },
      confidence: farmReport.confidence,
      date: farmReport.date,
    };
  }

  return null;
}
