"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Check, Edit3, HelpCircle, ZoomIn } from "lucide-react";
import { toast } from "sonner";
import {
  correctableDiseases,
  verificationQueue,
  type VerificationCase,
} from "@/components/officer/officer-data";
import { bilingual, OfficerPageHeader } from "@/components/officer/OfficerShared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { formatDisplayDate, formatNumber, formatPercent } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

type FilterTab = "all" | "urgent" | "normal";
type VerifyAction = "confirm" | "correct" | "more_info";

export function OfficerVerificationPage() {
  const { t, lang } = useLanguage();
  const [cases, setCases] = useState(verificationQueue);
  const [selectedId, setSelectedId] = useState<string | null>(verificationQueue[0]?.id ?? null);
  const [filter, setFilter] = useState<FilterTab>("all");
  const [action, setAction] = useState<VerifyAction>("confirm");
  const [correctedDisease, setCorrectedDisease] = useState("");
  const [officerNotes, setOfficerNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const filtered = useMemo(() => {
    return cases.filter((c) => {
      if (c.status !== "pending") return false;
      if (filter === "urgent") return c.urgent;
      if (filter === "normal") return !c.urgent;
      return true;
    });
  }, [cases, filter]);

  const selected = cases.find((c) => c.id === selectedId) ?? null;

  const pendingCount = cases.filter((c) => c.status === "pending").length;

  async function handleSubmit() {
    if (!selected) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    setCases((prev) =>
      prev.map((c) =>
        c.id === selected.id
          ? {
              ...c,
              status:
                action === "confirm"
                  ? "verified"
                  : action === "correct"
                    ? "corrected"
                    : "more_info",
            }
          : c
      )
    );
    toast.success(t("officer.verificationSubmitted"));
    setOfficerNotes("");
    setSubmitting(false);
    const next = filtered.find((c) => c.id !== selected.id && c.status === "pending");
    setSelectedId(next?.id ?? null);
  }

  return (
    <div className="space-y-4">
      <OfficerPageHeader
        title={t("officer.navVerification")}
        description={t("officer.verificationDesc")}
      />

      <Tabs value={filter} onValueChange={(v) => setFilter(v as FilterTab)}>
        <TabsList className="max-w-md">
          <TabsTrigger value="all">
            {t("officer.filterAll")} ({formatNumber(pendingCount, lang)})
          </TabsTrigger>
          <TabsTrigger value="urgent">{t("officer.filterUrgent")}</TabsTrigger>
          <TabsTrigger value="normal">{t("officer.filterNormal")}</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid gap-4 lg:grid-cols-[minmax(280px,340px)_1fr]">
        <div className="space-y-2 lg:max-h-[calc(100vh-12rem)] lg:overflow-y-auto">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {t("officer.queueEmpty")}
            </p>
          ) : (
            filtered.map((item) => (
              <VerificationQueueCard
                key={item.id}
                item={item}
                selected={selectedId === item.id}
                onSelect={() => setSelectedId(item.id)}
              />
            ))
          )}
        </div>

        {selected ? (
          <VerificationDetailPanel
            item={selected}
            action={action}
            onActionChange={setAction}
            correctedDisease={correctedDisease}
            onCorrectedDiseaseChange={setCorrectedDisease}
            officerNotes={officerNotes}
            onOfficerNotesChange={setOfficerNotes}
            onSubmit={handleSubmit}
            submitting={submitting}
          />
        ) : (
          <div className="flex min-h-[320px] items-center justify-center rounded-xl border border-dashed border-krishi-mist dark:border-krishi-dark-border">
            <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {t("officer.selectCase")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function VerificationQueueCard({
  item,
  selected,
  onSelect,
}: {
  item: VerificationCase;
  selected: boolean;
  onSelect: () => void;
}) {
  const { t, lang } = useLanguage();

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex w-full gap-3 rounded-xl border p-3 text-left transition-colors",
        selected
          ? "border-krishi-soil bg-krishi-soil/5 dark:border-krishi-sun dark:bg-krishi-sun/10"
          : "border-krishi-mist bg-white hover:border-krishi-soil/40 dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
      )}
    >
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
        <Image src={item.imageUrl} alt="" fill className="object-cover" sizes="64px" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="truncate text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
            {lang === "bn" ? item.farmerNameBn : item.farmerNameEn}
          </p>
          {item.urgent && <Badge variant="danger">{t("officer.filterUrgent")}</Badge>}
        </div>
        <p className="mt-0.5 truncate text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {bilingual(item.diseaseName, lang)} · {formatPercent(item.confidence, lang)}
        </p>
        <p className="mt-1 text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
          {formatDisplayDate(new Date(item.submittedAt), lang)}
        </p>
      </div>
    </button>
  );
}

function VerificationDetailPanel({
  item,
  action,
  onActionChange,
  correctedDisease,
  onCorrectedDiseaseChange,
  officerNotes,
  onOfficerNotesChange,
  onSubmit,
  submitting,
}: {
  item: VerificationCase;
  action: VerifyAction;
  onActionChange: (a: VerifyAction) => void;
  correctedDisease: string;
  onCorrectedDiseaseChange: (v: string) => void;
  officerNotes: string;
  onOfficerNotesChange: (v: string) => void;
  onSubmit: () => void;
  submitting: boolean;
}) {
  const { t, lang } = useLanguage();

  return (
    <div className="space-y-4 rounded-xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-6">
      <div className="relative aspect-video max-h-[280px] w-full overflow-hidden rounded-xl bg-krishi-mist/30">
        <Image src={item.imageUrl} alt="" fill className="object-contain" sizes="(max-width: 768px) 100vw, 50vw" />
        <div className="absolute bottom-2 right-2 rounded-lg bg-black/50 px-2 py-1 text-xs text-white">
          <ZoomIn className="mr-1 inline h-3 w-3" />
          {t("officer.zoomHint")}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">{t("officer.farmer")}</p>
          <p className="font-medium">{lang === "bn" ? item.farmerNameBn : item.farmerNameEn}</p>
        </div>
        <div>
          <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">{t("officer.location")}</p>
          <p className="font-medium">{lang === "bn" ? item.locationBn : item.locationEn}</p>
        </div>
      </div>

      <div className="rounded-xl border border-krishi-mist bg-krishi-rice/50 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50">
        <h3 className="text-sm font-semibold text-krishi-soil dark:text-krishi-sun">
          {t("officer.aiAnalysis")}
        </h3>
        <p className="mt-2 text-lg font-semibold">
          {bilingual(item.diseaseName, lang)}{" "}
          <span className="font-mono text-base text-krishi-danger">
            ({formatPercent(item.confidence, lang)})
          </span>
        </p>
        <p className="mt-2 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
          {bilingual(item.cause, lang)}
        </p>
        <ul className="mt-2 list-inside list-disc text-sm text-krishi-ink/75 dark:text-krishi-dark-text/75">
          {(lang === "bn" ? item.treatment.bn : item.treatment.en).map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
          <strong>{t("officer.pesticide")}:</strong> {bilingual(item.pesticide, lang)}
        </p>
      </div>

      <div className="space-y-3 border-t border-krishi-mist pt-4 dark:border-krishi-dark-border">
        <h3 className="text-sm font-semibold">{t("officer.officerVerification")}</h3>
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "confirm" as const, icon: Check, label: t("officer.actionConfirm") },
              { id: "correct" as const, icon: Edit3, label: t("officer.actionCorrect") },
              { id: "more_info" as const, icon: HelpCircle, label: t("officer.actionMoreInfo") },
            ] as const
          ).map(({ id, icon: Icon, label }) => (
            <Button
              key={id}
              type="button"
              size="sm"
              variant={action === id ? "default" : "outline"}
              className={action === id ? "bg-krishi-soil hover:bg-krishi-soil/90 dark:bg-krishi-soil" : ""}
              onClick={() => onActionChange(id)}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Button>
          ))}
        </div>

        {action === "correct" && (
          <div className="space-y-2">
            <Label>{t("officer.correctDisease")}</Label>
            <Select value={correctedDisease} onValueChange={onCorrectedDiseaseChange}>
              <SelectTrigger>
                <SelectValue placeholder={t("officer.selectDisease")} />
              </SelectTrigger>
              <SelectContent>
                {correctableDiseases.map((d) => (
                  <SelectItem key={d.bn} value={d.bn}>
                    {lang === "bn" ? d.bn : d.en}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <div className="space-y-2">
          <Label>
            {action === "more_info" ? t("officer.requestDetails") : t("officer.officerNotes")}
          </Label>
          <Textarea
            rows={3}
            value={officerNotes}
            onChange={(e) => onOfficerNotesChange(e.target.value)}
            placeholder={t("officer.notesPlaceholder")}
          />
        </div>

        <Button
          className="w-full bg-krishi-soil hover:bg-krishi-soil/90 sm:w-auto dark:bg-krishi-soil"
          size="lg"
          onClick={onSubmit}
          disabled={submitting || (action === "correct" && !correctedDisease)}
        >
          {submitting ? t("common.loading") : t("officer.submitVerification")}
        </Button>
        <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
          {t("officer.verificationNotify")}
        </p>
      </div>
    </div>
  );
}
