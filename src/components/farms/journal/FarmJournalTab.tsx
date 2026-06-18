"use client";

import { useMemo, useState } from "react";
import { LayoutGrid, GitBranch } from "lucide-react";
import { FarmSectionHeader } from "@/components/farms/FarmSectionHeader";
import { JournalCompareDialog } from "@/components/farms/journal/JournalCompareDialog";
import {
  JournalComposerDialog,
  JournalUploadBar,
  type JournalComposerValues,
} from "@/components/farms/journal/JournalComposerDialog";
import { JournalEmptyState } from "@/components/farms/journal/JournalEmptyState";
import { JournalEntryDialog } from "@/components/farms/journal/JournalEntryDialog";
import { JournalGridView } from "@/components/farms/journal/JournalGridView";
import { JournalTimelineView } from "@/components/farms/journal/JournalTimelineView";
import type { CropStage, Farm, FarmJournalEntry } from "@/components/farms/farms-data";
import { useFarms } from "@/context/FarmsContext";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type JournalView = "grid" | "timeline";

interface FarmJournalTabProps {
  farm: Farm;
}

export function FarmJournalTab({ farm }: FarmJournalTabProps) {
  const { t } = useLanguage();
  const { updateFarm } = useFarms();

  const [view, setView] = useState<JournalView>("grid");
  const [composerOpen, setComposerOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<FarmJournalEntry | null>(null);
  const [entryDialogOpen, setEntryDialogOpen] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [compareSelection, setCompareSelection] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const entries = farm.journalEntries;

  const compareEntries = useMemo((): [FarmJournalEntry, FarmJournalEntry] | null => {
    if (compareSelection.length !== 2) return null;
    const a = entries.find((e) => e.id === compareSelection[0]);
    const b = entries.find((e) => e.id === compareSelection[1]);
    if (!a || !b) return null;
    return [a, b];
  }, [compareSelection, entries]);

  const handlePost = (values: JournalComposerValues) => {
    const newEntry: FarmJournalEntry = {
      id: `je-${Date.now()}`,
      farmId: farm.id,
      imageUrl: values.imageUrl,
      caption: values.caption,
      cropStage: values.cropStage,
      date: new Date().toISOString().split("T")[0]!,
    };

    updateFarm(farm.id, (f) => ({
      ...f,
      journalEntries: [newEntry, ...f.journalEntries],
    }));
    toast.success(t("journal.posted"));
  };

  const handleSave = (
    entryId: string,
    updates: { caption: string; cropStage: CropStage }
  ) => {
    updateFarm(farm.id, (f) => ({
      ...f,
      journalEntries: f.journalEntries.map((e) =>
        e.id === entryId ? { ...e, ...updates } : e
      ),
    }));
    toast.success(t("journal.updated"));
  };

  const handleDelete = (entryId: string) => {
    updateFarm(farm.id, (f) => ({
      ...f,
      journalEntries: f.journalEntries.filter((e) => e.id !== entryId),
    }));
    toast.success(t("journal.deleted"));
  };

  const handleCompareSelect = (entryId: string) => {
    setCompareSelection((prev) => {
      if (prev.includes(entryId)) {
        return prev.filter((id) => id !== entryId);
      }
      if (prev.length >= 2) {
        return [prev[1]!, entryId];
      }
      return [...prev, entryId];
    });
  };

  const toggleCompareMode = () => {
    setCompareMode((v) => !v);
    setCompareSelection([]);
  };

  return (
    <div className="space-y-4">
      <FarmSectionHeader
        title={t("farms.tabJournal")}
        description={t("journal.tabDesc")}
      />

      <JournalUploadBar
        onOpenComposer={() => setComposerOpen(true)}
        compareMode={compareMode}
        onToggleCompare={toggleCompareMode}
        compareSelectionCount={compareSelection.length}
        onViewCompare={() => setCompareOpen(true)}
      />

      {compareMode && (
        <p className="text-center text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {t("journal.compareHint")}
        </p>
      )}

      <div className="flex justify-center">
        <div className="inline-flex rounded-full border border-krishi-mist bg-white p-1 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
          {(
            [
              { key: "grid" as const, icon: LayoutGrid, label: t("journal.viewGrid") },
              { key: "timeline" as const, icon: GitBranch, label: t("journal.viewTimeline") },
            ] as const
          ).map(({ key, icon: Icon, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setView(key)}
              className={cn(
                "flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2",
                view === key
                  ? "bg-krishi-canopy text-white dark:bg-krishi-leaf dark:text-krishi-dark-bg"
                  : "text-krishi-ink/60 hover:text-krishi-ink dark:text-krishi-dark-text/60"
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
            </button>
          ))}
        </div>
      </div>

      {entries.length === 0 ? (
        <JournalEmptyState />
      ) : view === "grid" ? (
        <JournalGridView
          entries={entries}
          compareMode={compareMode}
          compareSelection={compareSelection}
          onEntryClick={(entry) => {
            setSelectedEntry(entry);
            setEntryDialogOpen(true);
          }}
          onCompareSelect={handleCompareSelect}
        />
      ) : (
        <JournalTimelineView
          entries={entries}
          onEntryClick={(entry) => {
            setSelectedEntry(entry);
            setEntryDialogOpen(true);
          }}
        />
      )}

      <JournalComposerDialog
        open={composerOpen}
        onOpenChange={setComposerOpen}
        onPost={handlePost}
      />

      <JournalEntryDialog
        farm={farm}
        entry={selectedEntry}
        open={entryDialogOpen}
        onOpenChange={setEntryDialogOpen}
        onSave={handleSave}
        onDelete={handleDelete}
      />

      <JournalCompareDialog
        entries={compareEntries}
        open={compareOpen}
        onOpenChange={setCompareOpen}
      />
    </div>
  );
}
