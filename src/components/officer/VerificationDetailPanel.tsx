"use client";

import Image from "next/image";
import {
  Check,
  Edit3,
  HelpCircle,
  MapPin,
  Sprout,
  User,
  ZoomIn,
} from "lucide-react";
import {
  correctableDiseases,
  type VerificationCase,
} from "@/components/officer/officer-data";
import { bilingual } from "@/components/officer/OfficerShared";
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
import { Textarea } from "@/components/ui/textarea";
import { formatDisplayDate, formatPercent } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

export type VerifyAction = "confirm" | "correct" | "more_info";

interface VerificationDetailPanelProps {
  item: VerificationCase;
  action: VerifyAction;
  onActionChange: (a: VerifyAction) => void;
  correctedDisease: string;
  onCorrectedDiseaseChange: (v: string) => void;
  officerNotes: string;
  onOfficerNotesChange: (v: string) => void;
  onSubmit: () => void;
  submitting: boolean;
  onBack?: () => void;
}

const ACTION_OPTIONS: {
  id: VerifyAction;
  icon: typeof Check;
  titleKey: "officer.actionConfirm" | "officer.actionCorrect" | "officer.actionMoreInfo";
  descKey: "officer.actionConfirmDesc" | "officer.actionCorrectDesc" | "officer.actionMoreInfoDesc";
}[] = [
  {
    id: "confirm",
    icon: Check,
    titleKey: "officer.actionConfirm",
    descKey: "officer.actionConfirmDesc",
  },
  {
    id: "correct",
    icon: Edit3,
    titleKey: "officer.actionCorrect",
    descKey: "officer.actionCorrectDesc",
  },
  {
    id: "more_info",
    icon: HelpCircle,
    titleKey: "officer.actionMoreInfo",
    descKey: "officer.actionMoreInfoDesc",
  },
];

export function VerificationDetailPanel({
  item,
  action,
  onActionChange,
  correctedDisease,
  onCorrectedDiseaseChange,
  officerNotes,
  onOfficerNotesChange,
  onSubmit,
  submitting,
  onBack,
}: VerificationDetailPanelProps) {
  const { t, lang } = useLanguage();
  const isLowConfidence = item.confidence < 60;

  return (
    <div className="overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-soil/8 via-krishi-rice to-krishi-sun/5 px-4 py-4 dark:border-krishi-dark-border dark:from-krishi-soil/15 dark:via-krishi-dark-surface dark:to-krishi-sun/5 sm:px-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center rounded-full border border-krishi-soil/20 bg-krishi-soil/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-krishi-soil dark:border-krishi-sun/25 dark:bg-krishi-sun/10 dark:text-krishi-sun">
              {t("officer.verificationCaseBadge")}
            </span>
            <h2 className="mt-2 text-lg font-bold text-krishi-ink dark:text-krishi-dark-text sm:text-xl">
              {bilingual(item.diseaseName, lang)}
            </h2>
            <p className="mt-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {lang === "bn" ? item.farmerNameBn : item.farmerNameEn}
              {" · "}
              {formatDisplayDate(new Date(item.submittedAt), lang)}
            </p>
          </div>
          {onBack ? (
            <Button type="button" variant="outline" size="sm" className="shrink-0 lg:hidden" onClick={onBack}>
              {t("officer.verificationBackToQueue")}
            </Button>
          ) : null}
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-6">
        <div className="relative aspect-[4/3] max-h-[320px] w-full overflow-hidden rounded-2xl bg-krishi-mist/30 ring-1 ring-krishi-mist dark:bg-krishi-dark-border/30 dark:ring-krishi-dark-border">
          <Image
            src={item.imageUrl}
            alt=""
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(27,77,62,0.35)_0%,transparent_40%)]"
          />
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
            <Badge variant={isLowConfidence ? "danger" : "warning"} className="shadow-sm">
              {t("officer.verificationConfidenceLabel")}: {formatPercent(item.confidence, lang)}
            </Badge>
            <span className="inline-flex items-center gap-1 rounded-lg bg-black/55 px-2.5 py-1.5 text-xs text-white backdrop-blur-sm">
              <ZoomIn className="h-3.5 w-3.5" />
              {t("officer.zoomHint")}
            </span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <InfoChip icon={User} label={t("officer.farmer")}>
            {lang === "bn" ? item.farmerNameBn : item.farmerNameEn}
          </InfoChip>
          <InfoChip icon={Sprout} label={t("officer.verificationFarmLabel")}>
            {lang === "bn" ? item.farmNameBn : item.farmNameEn}
          </InfoChip>
          <InfoChip icon={MapPin} label={t("officer.location")}>
            {lang === "bn" ? item.locationBn : item.locationEn}
          </InfoChip>
        </div>

        <div className="rounded-2xl border border-krishi-mist/80 bg-linear-to-br from-krishi-rice/80 via-white to-krishi-leaf/5 p-5 dark:border-krishi-dark-border dark:from-krishi-dark-bg/50 dark:via-krishi-dark-surface dark:to-krishi-leaf/5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-krishi-soil dark:text-krishi-sun">
              {t("officer.aiAnalysis")}
            </h3>
            <Badge variant="secondary">
              {lang === "bn" ? item.cropBn : item.cropEn}
            </Badge>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
            {bilingual(item.cause, lang)}
          </p>

          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
              {t("officer.verificationTreatmentTitle")}
            </p>
            <ul className="mt-2 space-y-1.5">
              {(lang === "bn" ? item.treatment.bn : item.treatment.en).map((line, i) => (
                <li
                  key={i}
                  className="flex gap-2 text-sm text-krishi-ink/80 dark:text-krishi-dark-text/80"
                >
                  <span className="font-data text-krishi-leaf">{i + 1}.</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 rounded-xl border border-krishi-sun/25 bg-krishi-sun/8 px-4 py-3 dark:border-krishi-sun/15 dark:bg-krishi-sun/5">
            <p className="text-xs font-semibold text-krishi-soil dark:text-krishi-sun">
              {t("officer.pesticide")}
            </p>
            <p className="mt-1 text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
              {bilingual(item.pesticide, lang)}
            </p>
          </div>
        </div>

        <div className="space-y-4 border-t border-krishi-mist pt-5 dark:border-krishi-dark-border">
          <div>
            <h3 className="font-bold text-krishi-ink dark:text-krishi-dark-text">
              {t("officer.officerVerification")}
            </h3>
            <p className="mt-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
              {t("officer.verificationActionHint")}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {ACTION_OPTIONS.map(({ id, icon: Icon, titleKey, descKey }) => (
              <button
                key={id}
                type="button"
                onClick={() => onActionChange(id)}
                className={cn(
                  "flex min-h-[88px] flex-col items-start rounded-2xl border p-4 text-left transition-all",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-soil focus-visible:ring-offset-2 dark:focus-visible:ring-krishi-sun",
                  action === id
                    ? "border-krishi-soil bg-krishi-soil/8 shadow-md ring-1 ring-krishi-soil/20 dark:border-krishi-sun dark:bg-krishi-sun/10 dark:ring-krishi-sun/20"
                    : "border-krishi-mist/80 bg-white hover:border-krishi-soil/30 dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5",
                    action === id
                      ? "text-krishi-soil dark:text-krishi-sun"
                      : "text-krishi-ink/50 dark:text-krishi-dark-text/50"
                  )}
                />
                <span className="mt-2 text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
                  {t(titleKey)}
                </span>
                <span className="mt-0.5 text-xs leading-snug text-krishi-ink/55 dark:text-krishi-dark-text/55">
                  {t(descKey)}
                </span>
              </button>
            ))}
          </div>

          {action === "correct" && (
            <div className="space-y-2 rounded-2xl border border-krishi-mist/80 bg-krishi-rice/40 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
              <Label className="font-semibold">{t("officer.correctDisease")}</Label>
              <Select value={correctedDisease} onValueChange={onCorrectedDiseaseChange}>
                <SelectTrigger className="h-11 rounded-xl">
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
            <Label className="font-semibold">
              {action === "more_info" ? t("officer.requestDetails") : t("officer.officerNotes")}
            </Label>
            <Textarea
              rows={4}
              value={officerNotes}
              onChange={(e) => onOfficerNotesChange(e.target.value)}
              placeholder={t("officer.notesPlaceholder")}
              className="min-h-[120px] resize-y rounded-xl border-krishi-mist bg-krishi-rice/50 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50"
            />
          </div>

          <Button
            className="h-12 w-full bg-krishi-soil shadow-md hover:bg-krishi-soil/90 sm:w-auto dark:bg-krishi-soil"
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
    </div>
  );
}

function InfoChip({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof User;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-krishi-mist/80 bg-krishi-rice/30 p-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/30">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <p className="mt-1 text-sm font-medium leading-snug text-krishi-ink dark:text-krishi-dark-text">
        {children}
      </p>
    </div>
  );
}
