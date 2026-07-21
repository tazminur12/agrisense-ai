"use client";

import { CheckCircle2, Send, Sprout, User } from "lucide-react";
import type { AdvisoryThread } from "@/components/officer/officer-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

interface AdvisoryConversationPanelProps {
  thread: AdvisoryThread;
  reply: string;
  onReplyChange: (value: string) => void;
  onSend: () => void;
  onResolve: () => void;
  onBack?: () => void;
}

export function AdvisoryConversationPanel({
  thread,
  reply,
  onReplyChange,
  onSend,
  onResolve,
  onBack,
}: AdvisoryConversationPanelProps) {
  const { t, lang } = useLanguage();
  const isOpen = thread.status === "open";

  return (
    <div className="flex h-full min-h-[480px] flex-col overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface lg:min-h-[calc(100vh-18rem)]">
      <div className="border-b border-krishi-mist/80 bg-linear-to-r from-krishi-soil/8 via-krishi-rice to-krishi-sun/5 px-4 py-4 dark:border-krishi-dark-border dark:from-krishi-soil/15 dark:via-krishi-dark-surface dark:to-krishi-sun/5 sm:px-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-flex items-center rounded-full border border-krishi-soil/20 bg-krishi-soil/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-krishi-soil dark:border-krishi-sun/25 dark:bg-krishi-sun/10 dark:text-krishi-sun">
              {t("officer.advisoryThreadBadge")}
            </span>
            <h2 className="mt-2 text-lg font-bold leading-snug text-krishi-ink dark:text-krishi-dark-text sm:text-xl">
              {lang === "bn" ? thread.subjectBn : thread.subjectEn}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                <User className="h-3.5 w-3.5" />
                {lang === "bn" ? thread.farmerNameBn : thread.farmerNameEn}
              </span>
              <span className="text-krishi-ink/30 dark:text-krishi-dark-text/30">·</span>
              <span className="inline-flex items-center gap-1.5 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                <Sprout className="h-3.5 w-3.5" />
                {lang === "bn" ? thread.farmNameBn : thread.farmNameEn}
              </span>
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2">
            {onBack ? (
              <Button type="button" variant="outline" size="sm" className="lg:hidden" onClick={onBack}>
                {t("officer.advisoryBackToList")}
              </Button>
            ) : null}
            <Badge variant={thread.priority === "urgent" ? "danger" : "secondary"}>
              {thread.priority === "urgent"
                ? t("officer.filterUrgent")
                : t("officer.filterNormal")}
            </Badge>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto bg-krishi-rice/20 p-4 dark:bg-krishi-dark-bg/20 sm:p-6">
        {thread.messages.map((msg) => {
          const isOfficer = msg.from === "officer";
          return (
            <div
              key={msg.id}
              className={cn("flex flex-col gap-1", isOfficer ? "items-end" : "items-start")}
            >
              <span className="px-1 text-[11px] font-semibold uppercase tracking-wide text-krishi-ink/40 dark:text-krishi-dark-text/40">
                {isOfficer ? t("officer.advisoryYou") : t("officer.farmer")}
              </span>
              <div
                className={cn(
                  "max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm sm:max-w-[75%]",
                  isOfficer
                    ? "rounded-br-md bg-krishi-soil text-white dark:bg-krishi-soil"
                    : "rounded-bl-md border border-krishi-mist/80 bg-white text-krishi-ink dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text"
                )}
              >
                {lang === "bn" ? msg.textBn : msg.textEn}
              </div>
              <span className="px-1 text-[10px] text-krishi-ink/40 dark:text-krishi-dark-text/40">
                {formatRelativeTime(msg.at, lang)}
              </span>
            </div>
          );
        })}
      </div>

      {isOpen ? (
        <div className="border-t border-krishi-mist/80 bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
            {t("officer.advisoryComposeLabel")}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <Textarea
              value={reply}
              onChange={(e) => onReplyChange(e.target.value)}
              placeholder={t("officer.typeReply")}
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
              aria-label={t("officer.sendReply")}
            >
              <Send className="h-4 w-4" />
              {t("officer.sendReply")}
            </Button>
          </div>
          <Button
            variant="outline"
            className="mt-3 h-11 gap-2"
            onClick={onResolve}
          >
            <CheckCircle2 className="h-4 w-4" />
            {t("officer.markResolved")}
          </Button>
        </div>
      ) : (
        <div className="border-t border-krishi-mist/80 bg-krishi-sprout/8 px-4 py-4 dark:border-krishi-dark-border dark:bg-krishi-sprout/5 sm:px-6">
          <p className="flex items-center gap-2 text-sm font-medium text-krishi-canopy dark:text-krishi-sprout">
            <CheckCircle2 className="h-4 w-4" />
            {t("officer.advisoryResolvedBanner")}
          </p>
        </div>
      )}
    </div>
  );
}
