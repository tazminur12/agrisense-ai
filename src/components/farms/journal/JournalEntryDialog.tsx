"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Microscope, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogFooter,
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
import type { CropStage, Farm, FarmJournalEntry } from "@/components/farms/farms-data";
import { CropStageBadge } from "@/components/farms/journal/CropStageBadge";
import {
  CROP_STAGES,
  CROP_STAGE_KEYS,
  resolveDiseaseLink,
} from "@/components/farms/journal/farm-journal-utils";
import { useLanguage } from "@/hooks/useLanguage";
import { formatDisplayDate, formatPercent } from "@/lib/format-date";

interface JournalEntryDialogProps {
  farm: Farm;
  entry: FarmJournalEntry | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (entryId: string, updates: { caption: string; cropStage: CropStage }) => void;
  onDelete: (entryId: string) => void;
}

export function JournalEntryDialog({
  farm,
  entry,
  open,
  onOpenChange,
  onSave,
  onDelete,
}: JournalEntryDialogProps) {
  const { lang, t } = useLanguage();
  const [editing, setEditing] = useState(false);
  const [caption, setCaption] = useState("");
  const [cropStage, setCropStage] = useState<CropStage>("growth");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (entry) {
      setCaption(entry.caption);
      setCropStage(entry.cropStage);
      setEditing(false);
      setConfirmDelete(false);
    }
  }, [entry]);

  if (!entry) return null;

  const disease = resolveDiseaseLink(farm, entry);

  const handleSave = () => {
    onSave(entry.id, { caption, cropStage });
    setEditing(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t("common.cancel")} className="max-h-[90vh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{formatDisplayDate(new Date(entry.date), lang)}</DialogTitle>
        </DialogHeader>

        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Image
            src={entry.imageUrl}
            alt={entry.caption || t("journal.entryPhoto")}
            fill
            className="object-cover"
            unoptimized={entry.imageUrl.startsWith("blob:")}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <CropStageBadge stage={editing ? cropStage : entry.cropStage} />
        </div>

        {editing ? (
          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="edit-caption">{t("journal.captionLabel")}</Label>
              <Textarea
                id="edit-caption"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-stage">{t("journal.cropStage")}</Label>
              <Select
                value={cropStage}
                onValueChange={(v) => setCropStage(v as CropStage)}
              >
                <SelectTrigger id="edit-stage">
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
          </div>
        ) : (
          entry.caption && (
            <p className="text-sm leading-relaxed text-krishi-ink dark:text-krishi-dark-text">
              {entry.caption}
            </p>
          )
        )}

        {disease && (
          <div className="rounded-xl border border-krishi-sun/40 bg-krishi-sun/10 p-3 dark:border-krishi-sun/30">
            <div className="flex items-center gap-2 text-sm font-medium text-krishi-soil dark:text-krishi-sun">
              <Microscope className="h-4 w-4" aria-hidden />
              {t("journal.linkedDisease")}
            </div>
            <p className="mt-1 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
              {lang === "bn" ? disease.diseaseName.bn : disease.diseaseName.en}
            </p>
            <p className="mt-0.5 font-mono text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("dashboard.confidence")}: {formatPercent(disease.confidence, lang)}
            </p>
          </div>
        )}

        <DialogFooter className="flex-col gap-2 sm:flex-row sm:justify-between">
          <div className="flex gap-2">
            {editing ? (
              <>
                <Button type="button" variant="outline" onClick={() => setEditing(false)}>
                  {t("common.cancel")}
                </Button>
                <Button type="button" onClick={handleSave}>
                  {t("common.save")}
                </Button>
              </>
            ) : (
              <>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  onClick={() => setEditing(true)}
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden />
                  {t("journal.edit")}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-1.5 text-krishi-danger hover:text-krishi-danger"
                  onClick={() => setConfirmDelete(true)}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden />
                  {t("journal.delete")}
                </Button>
              </>
            )}
          </div>
        </DialogFooter>

        {confirmDelete && (
          <div className="rounded-xl border border-krishi-danger/30 bg-krishi-danger/5 p-3">
            <p className="text-sm text-krishi-ink dark:text-krishi-dark-text">
              {t("journal.deleteConfirm")}
            </p>
            <div className="mt-3 flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setConfirmDelete(false)}
              >
                {t("common.cancel")}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="border-krishi-danger/40 text-krishi-danger hover:bg-krishi-danger/10"
                onClick={() => {
                  onDelete(entry.id);
                  onOpenChange(false);
                }}
              >
                {t("journal.delete")}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
