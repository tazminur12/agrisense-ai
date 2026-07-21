"use client";

import { useMemo, useState } from "react";
import { ClipboardCheck, Search } from "lucide-react";
import { toast } from "sonner";
import { verificationQueue } from "@/components/officer/officer-data";
import { OfficerPageHeader, OfficerStatCard } from "@/components/officer/OfficerShared";
import {
  VerificationDetailPanel,
  type VerifyAction,
} from "@/components/officer/VerificationDetailPanel";
import { VerificationQueueCard } from "@/components/officer/VerificationQueueCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatNumber, formatPercent } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

type FilterTab = "all" | "urgent" | "normal";

export function OfficerVerificationPage() {
  const { t, lang } = useLanguage();
  const [cases, setCases] = useState(verificationQueue);
  const [selectedId, setSelectedId] = useState<string | null>(verificationQueue[0]?.id ?? null);
  const [filter, setFilter] = useState<FilterTab>("all");
  const [search, setSearch] = useState("");
  const [action, setAction] = useState<VerifyAction>("confirm");
  const [correctedDisease, setCorrectedDisease] = useState("");
  const [officerNotes, setOfficerNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  const pendingCases = useMemo(
    () => cases.filter((c) => c.status === "pending"),
    [cases]
  );

  const stats = useMemo(() => {
    const urgent = pendingCases.filter((c) => c.urgent).length;
    const avgConfidence =
      pendingCases.length > 0
        ? Math.round(
            pendingCases.reduce((sum, c) => sum + c.confidence, 0) / pendingCases.length
          )
        : 0;
    const reviewed = cases.filter((c) => c.status !== "pending").length;
    return { pending: pendingCases.length, urgent, avgConfidence, reviewed };
  }, [cases, pendingCases]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return pendingCases.filter((c) => {
      if (filter === "urgent" && !c.urgent) return false;
      if (filter === "normal" && c.urgent) return false;
      if (!q) return true;
      const name = lang === "bn" ? c.farmerNameBn : c.farmerNameEn;
      const disease = lang === "bn" ? c.diseaseName.bn : c.diseaseName.en;
      return name.toLowerCase().includes(q) || disease.toLowerCase().includes(q);
    });
  }, [pendingCases, filter, search, lang]);

  const selected = cases.find((c) => c.id === selectedId) ?? null;

  function selectCase(id: string) {
    setSelectedId(id);
    setMobileDetailOpen(true);
  }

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
    setCorrectedDisease("");
    setSubmitting(false);
    const next = filtered.find((c) => c.id !== selected.id);
    if (next) {
      setSelectedId(next.id);
    } else {
      setSelectedId(null);
      setMobileDetailOpen(false);
    }
  }

  return (
    <div className="space-y-6">
      <OfficerPageHeader
        title={t("officer.navVerification")}
        description={t("officer.verificationDescExtended")}
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <OfficerStatCard
          label={t("officer.verificationStatPending")}
          value={formatNumber(stats.pending, lang)}
          alert={stats.pending > 0}
        />
        <OfficerStatCard
          label={t("officer.verificationStatUrgent")}
          value={formatNumber(stats.urgent, lang)}
          alert={stats.urgent > 0}
        />
        <OfficerStatCard
          label={t("officer.verificationStatAvgConfidence")}
          value={formatPercent(stats.avgConfidence, lang)}
          sub={t("officer.verificationStatAvgSub")}
        />
        <OfficerStatCard
          label={t("officer.verificationStatReviewed")}
          value={formatNumber(stats.reviewed, lang)}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(300px,360px)_1fr] lg:items-start">
        <div
          className={cn(
            "space-y-4 rounded-2xl border border-krishi-mist/80 bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5",
            mobileDetailOpen && selected ? "hidden lg:block" : "block"
          )}
        >
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-krishi-ink dark:text-krishi-dark-text">
              <ClipboardCheck className="h-5 w-5 text-krishi-soil dark:text-krishi-sun" />
              {t("officer.verificationQueueLabel")}
              <span className="font-data text-sm font-normal text-krishi-ink/50 dark:text-krishi-dark-text/50">
                ({formatNumber(filtered.length, lang)})
              </span>
            </h2>
          </div>

          <Tabs value={filter} onValueChange={(v) => setFilter(v as FilterTab)}>
            <TabsList className="grid h-auto w-full grid-cols-3 gap-1">
              <TabsTrigger value="all" className="min-h-10 text-xs sm:text-sm">
                {t("officer.filterAll")}
              </TabsTrigger>
              <TabsTrigger value="urgent" className="min-h-10 text-xs sm:text-sm">
                {t("officer.filterUrgent")}
                {stats.urgent > 0 ? (
                  <span className="ml-1 rounded-full bg-krishi-danger/15 px-1.5 font-data text-[10px] text-krishi-danger">
                    {formatNumber(stats.urgent, lang)}
                  </span>
                ) : null}
              </TabsTrigger>
              <TabsTrigger value="normal" className="min-h-10 text-xs sm:text-sm">
                {t("officer.filterNormal")}
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40" />
            <Input
              className="h-11 rounded-xl pl-9"
              placeholder={t("officer.verificationSearch")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="max-h-[calc(100vh-20rem)] space-y-2.5 overflow-y-auto pr-0.5 lg:max-h-[calc(100vh-18rem)]">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-krishi-mist py-12 text-center dark:border-krishi-dark-border">
                <ClipboardCheck className="h-10 w-10 text-krishi-leaf/40" />
                <p className="mt-4 font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {t("officer.verificationEmptyTitle")}
                </p>
                <p className="mt-1 max-w-xs text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                  {t("officer.verificationEmptyDesc")}
                </p>
              </div>
            ) : (
              filtered.map((item) => (
                <VerificationQueueCard
                  key={item.id}
                  item={item}
                  selected={selectedId === item.id}
                  onSelect={() => selectCase(item.id)}
                />
              ))
            )}
          </div>
        </div>

        <div
          className={cn(
            mobileDetailOpen && selected ? "block" : "hidden lg:block"
          )}
        >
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
              onBack={() => setMobileDetailOpen(false)}
            />
          ) : (
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-krishi-mist bg-krishi-rice/20 px-6 text-center dark:border-krishi-dark-border dark:bg-krishi-dark-surface/30">
              <ClipboardCheck className="h-12 w-12 text-krishi-soil/30 dark:text-krishi-sun/30" />
              <p className="mt-4 font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {t("officer.verificationSelectTitle")}
              </p>
              <p className="mt-2 max-w-sm text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                {t("officer.selectCase")}
              </p>
              {filtered[0] ? (
                <Button
                  className="mt-6 h-11 bg-krishi-soil lg:hidden"
                  onClick={() => selectCase(filtered[0].id)}
                >
                  {t("officer.verificationReviewFirst")}
                </Button>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
