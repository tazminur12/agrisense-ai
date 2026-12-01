"use client";

import Image from "next/image";
import {
  CheckCircle2,
  ClipboardList,
  RotateCcw,
  Send,
  Sparkles,
  Sprout,
  Star,
  User,
} from "lucide-react";
import {
  ADVISORY_QUICK_REPLIES,
  type AdvisoryThread,
} from "@/components/officer/officer-data";
import type { AdvisoryViewer } from "@/context/AdvisoryContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { formatShortDate } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const CATEGORY_KEYS: Record<AdvisoryThread["category"], TranslationKey> = {
  disease: "advice.catDisease",
  fertilizer: "advice.catFertilizer",
  weather: "advice.catWeather",
  pest: "advice.catPest",
  storage: "advice.catStorage",
  general: "advice.catGeneral",
};

const SOURCE_KEYS: Record<AdvisoryThread["source"], TranslationKey> = {
  farmer: "advice.sourceFarmer",
  ai_escalation: "advice.sourceAi",
  verification: "advice.sourceVerification",
  officer_outreach: "advice.sourceOfficer",
};

const STATUS_KEYS: Record<AdvisoryThread["status"], TranslationKey> = {
  awaiting_officer: "advice.statusAwaitingOfficer",
  awaiting_farmer: "advice.statusAwaitingFarmer",
  resolved: "advice.statusResolved",
};

const KIND_KEYS: Record<
  NonNullable<AdvisoryThread["messages"][number]["kind"]>,
  TranslationKey
> = {
  text: "advice.kindText",
  advice: "advice.kindAdvice",
  follow_up: "advice.kindFollowUp",
  outcome: "advice.kindOutcome",
};

interface AdvisoryConversationPanelProps {
  thread: AdvisoryThread;
  viewer: AdvisoryViewer;
  reply: string;
  onReplyChange: (value: string) => void;
  onSend: () => void;
  onResolve?: () => void;
  onReopen?: () => void;
  onRequestFollowUp?: () => void;
  onRateOutcome?: (rating: number) => void;
  onBack?: () => void;
}

export function AdvisoryConversationPanel({
  thread,
  viewer,
  reply,
  onReplyChange,
  onSend,
  onResolve,
  onReopen,
  onRequestFollowUp,
  onRateOutcome,
  onBack,
}: AdvisoryConversationPanelProps) {
  const { t, lang } = useLanguage();
  const isResolved = thread.status === "resolved";
  const canCompose =
    !isResolved ||
    (viewer === "farmer" && Boolean(onReopen));
  const counterpartName =
    viewer === "officer"
      ? lang === "bn"
        ? thread.farmerNameBn
        : thread.farmerNameEn
      : lang === "bn"
        ? thread.officerNameBn
        : thread.officerNameEn;

  const quickReplies = ADVISORY_QUICK_REPLIES.filter(
    (q) => q.category === thread.category || q.category === "general"
  ).slice(0, 3);

  return (
    <div className="flex h-full min-h-[480px] flex-col overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface lg:min-h-[calc(100vh-18rem)]">
      <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-soil/8 via-krishi-rice to-krishi-sun/5 px-4 py-4 dark:border-krishi-dark-border dark:from-krishi-soil/15 dark:via-krishi-dark-surface dark:to-krishi-sun/5 sm:px-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-krishi-soil/20 bg-krishi-soil/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-krishi-soil dark:border-krishi-sun/25 dark:bg-krishi-sun/10 dark:text-krishi-sun">
                {t("advice.threadBadge")}
              </span>
              <Badge variant="secondary" className="text-[10px]">
                {t(CATEGORY_KEYS[thread.category])}
              </Badge>
              <Badge variant="outline" className="text-[10px]">
                {t(SOURCE_KEYS[thread.source])}
              </Badge>
            </div>
            <h2 className="mt-2 text-lg font-bold leading-snug text-krishi-ink dark:text-krishi-dark-text sm:text-xl">
              {lang === "bn" ? thread.subjectBn : thread.subjectEn}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                <User className="h-3.5 w-3.5" aria-hidden />
                {counterpartName}
              </span>
              <span className="text-krishi-ink/30 dark:text-krishi-dark-text/30">·</span>
              <span className="inline-flex items-center gap-1.5 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                <Sprout className="h-3.5 w-3.5" aria-hidden />
                {lang === "bn" ? thread.farmNameBn : thread.farmNameEn}
              </span>
            </div>
            {thread.followUpAt ? (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-krishi-sun dark:text-krishi-sun">
                <ClipboardList className="h-3.5 w-3.5" aria-hidden />
                {t("advice.followUpDue")}: {formatShortDate(thread.followUpAt, lang)}
              </p>
            ) : null}
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2">
            {onBack ? (
              <Button type="button" variant="outline" size="sm" className="lg:hidden" onClick={onBack}>
                {t("advice.backToList")}
              </Button>
            ) : null}
            <Badge variant={thread.priority === "urgent" ? "danger" : "secondary"}>
              {thread.priority === "urgent"
                ? t("officer.filterUrgent")
                : t("officer.filterNormal")}
            </Badge>
            <Badge
              variant={
                thread.status === "resolved"
                  ? "success"
                  : thread.status === "awaiting_officer"
                    ? "warning"
                    : "secondary"
              }
            >
              {t(STATUS_KEYS[thread.status])}
            </Badge>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto bg-krishi-rice/20 p-4 dark:bg-krishi-dark-bg/20 sm:p-6">
        {thread.messages.map((msg) => {
          const mine =
            (viewer === "officer" && msg.from === "officer") ||
            (viewer === "farmer" && msg.from === "farmer");
          return (
            <div
              key={msg.id}
              className={cn("flex flex-col gap-1", mine ? "items-end" : "items-start")}
            >
              <div className="flex items-center gap-2 px-1">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-krishi-ink/40 dark:text-krishi-dark-text/40">
                  {mine
                    ? t("advice.you")
                    : msg.from === "officer"
                      ? t("advice.officer")
                      : t("advice.farmer")}
                </span>
                {msg.kind !== "text" ? (
                  <span className="rounded-full bg-krishi-mist/80 px-1.5 py-0.5 text-[10px] text-krishi-ink/55 dark:bg-krishi-dark-border dark:text-krishi-dark-text/55">
                    {t(KIND_KEYS[msg.kind])}
                  </span>
                ) : null}
              </div>
              <div
                className={cn(
                  "max-w-[88%] space-y-2 rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm sm:max-w-[75%]",
                  mine
                    ? "rounded-br-md bg-krishi-soil text-white dark:bg-krishi-soil"
                    : "rounded-bl-md border border-krishi-mist/80 bg-white text-krishi-ink dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text",
                  msg.kind === "follow_up" && !mine && "border-krishi-sun/40 bg-krishi-sun/10",
                  msg.kind === "advice" && !mine && "border-krishi-leaf/30"
                )}
              >
                {msg.imageUrl ? (
                  <div className="relative mb-1 aspect-video w-full min-w-[180px] overflow-hidden rounded-xl">
                    <Image
                      src={msg.imageUrl}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="320px"
                    />
                  </div>
                ) : null}
                {lang === "bn" ? msg.textBn : msg.textEn}
              </div>
              <span className="px-1 text-[10px] text-krishi-ink/40 dark:text-krishi-dark-text/40">
                {formatRelativeTime(msg.at, lang)}
              </span>
            </div>
          );
        })}
      </div>

      {isResolved ? (
        <div className="space-y-3 border-t border-krishi-mist/80 bg-krishi-sprout/8 px-4 py-4 dark:border-krishi-dark-border dark:bg-krishi-sprout/5 sm:px-6">
          <p className="flex items-center gap-2 text-sm font-medium text-krishi-canopy dark:text-krishi-sprout">
            <CheckCircle2 className="h-4 w-4" aria-hidden />
            {t("advice.resolvedBanner")}
          </p>
          {thread.outcomeRating ? (
            <p className="flex items-center gap-1 text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
              <Star className="h-3.5 w-3.5 fill-krishi-sun text-krishi-sun" aria-hidden />
              {t("advice.outcomeRated")}: {thread.outcomeRating}/5
            </p>
          ) : null}
          {viewer === "farmer" && !thread.outcomeRating && onRateOutcome ? (
            <div className="flex flex-wrap gap-2">
              <span className="w-full text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                {t("advice.ratePrompt")}
              </span>
              {[1, 2, 3, 4, 5].map((n) => (
                <Button
                  key={n}
                  type="button"
                  variant="outline"
                  size="sm"
                  className="min-h-11 min-w-11"
                  onClick={() => onRateOutcome(n)}
                  aria-label={`${t("advice.ratePrompt")} ${n}`}
                >
                  {n}
                </Button>
              ))}
            </div>
          ) : null}
          {onReopen ? (
            <Button type="button" variant="outline" className="h-11 gap-2" onClick={onReopen}>
              <RotateCcw className="h-4 w-4" aria-hidden />
              {t("advice.reopen")}
            </Button>
          ) : null}
        </div>
      ) : (
        <div className="border-t border-krishi-mist/80 bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5">
          {viewer === "officer" && quickReplies.length > 0 ? (
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
                <Sparkles className="h-3 w-3" aria-hidden />
                {t("advice.quickReplies")}
              </span>
              {quickReplies.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() =>
                    onReplyChange(lang === "bn" ? q.textBn : q.textEn)
                  }
                  className="rounded-xl border border-krishi-mist px-3 py-2 text-left text-xs text-krishi-ink/80 transition-colors hover:border-krishi-leaf hover:bg-krishi-canopy/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf dark:border-krishi-dark-border dark:text-krishi-dark-text/80"
                >
                  {lang === "bn" ? q.textBn : q.textEn}
                </button>
              ))}
            </div>
          ) : null}

          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
            {viewer === "officer" ? t("advice.composeOfficer") : t("advice.composeFarmer")}
          </p>
          {canCompose ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <Textarea
                value={reply}
                onChange={(e) => onReplyChange(e.target.value)}
                placeholder={
                  viewer === "officer" ? t("advice.typeReply") : t("advice.typeMessage")
                }
                rows={3}
                className="min-h-[88px] flex-1 resize-none rounded-xl border-krishi-mist bg-krishi-rice/40 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    onSend();
                  }
                }}
              />
              <Button
                className="h-11 shrink-0 gap-2 bg-krishi-soil shadow-md hover:bg-krishi-soil/90 sm:w-auto"
                onClick={onSend}
                disabled={!reply.trim()}
                aria-label={t("advice.send")}
              >
                <Send className="h-4 w-4" aria-hidden />
                {t("advice.send")}
              </Button>
            </div>
          ) : null}

          <div className="mt-3 flex flex-wrap gap-2">
            {viewer === "officer" && onRequestFollowUp ? (
              <Button type="button" variant="outline" className="h-11 gap-2" onClick={onRequestFollowUp}>
                <ClipboardList className="h-4 w-4" aria-hidden />
                {t("advice.requestFollowUp")}
              </Button>
            ) : null}
            {viewer === "officer" && onResolve ? (
              <Button type="button" variant="outline" className="h-11 gap-2" onClick={onResolve}>
                <CheckCircle2 className="h-4 w-4" aria-hidden />
                {t("advice.markResolved")}
              </Button>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
