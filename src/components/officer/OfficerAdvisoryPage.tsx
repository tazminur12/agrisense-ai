"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { toast } from "sonner";
import {
  advisoryThreads,
  type AdvisoryThread,
} from "@/components/officer/officer-data";
import { OfficerPageHeader } from "@/components/officer/OfficerShared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/hooks/useLanguage";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { cn } from "@/lib/utils";

export function OfficerAdvisoryPage() {
  const { t, lang } = useLanguage();
  const [threads, setThreads] = useState(advisoryThreads);
  const [selected, setSelected] = useState<AdvisoryThread | null>(advisoryThreads[0] ?? null);
  const [reply, setReply] = useState("");

  const openCount = threads.filter((th) => th.status === "open").length;

  const sorted = useMemo(
    () =>
      [...threads].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    [threads]
  );

  function sendReply() {
    if (!selected || !reply.trim()) return;
    const newMsg = {
      id: `m-${Date.now()}`,
      from: "officer" as const,
      textBn: reply.trim(),
      textEn: reply.trim(),
      at: new Date().toISOString(),
    };
    const updated = {
      messages: [...selected.messages, newMsg],
    };
    setThreads((prev) =>
      prev.map((th) => (th.id === selected.id ? { ...th, ...updated } : th))
    );
    setSelected((s) => (s ? { ...s, ...updated } : null));
    setReply("");
    toast.success(t("officer.replySent"));
  }

  function markResolved() {
    if (!selected) return;
    setThreads((prev) =>
      prev.map((th) =>
        th.id === selected.id ? { ...th, status: "resolved" as const } : th
      )
    );
    setSelected((s) => (s ? { ...s, status: "resolved" } : null));
    toast.success(t("officer.markedResolved"));
  }

  return (
    <div className="space-y-4">
      <OfficerPageHeader
        title={t("officer.navAdvisory")}
        description={t("officer.advisoryDesc")}
      />

      <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
        {openCount} {t("officer.openThreads")}
      </p>

      <div className="grid gap-4 lg:grid-cols-[minmax(260px,320px)_1fr]">
        <div className="space-y-2 lg:max-h-[calc(100vh-14rem)] lg:overflow-y-auto">
          {sorted.map((thread) => (
            <button
              key={thread.id}
              type="button"
              onClick={() => setSelected(thread)}
              className={cn(
                "w-full rounded-xl border p-3 text-left transition-colors",
                selected?.id === thread.id
                  ? "border-krishi-soil bg-krishi-soil/5 dark:border-krishi-sun dark:bg-krishi-sun/10"
                  : "border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium">
                  {lang === "bn" ? thread.farmerNameBn : thread.farmerNameEn}
                </p>
                <Badge variant={thread.priority === "urgent" ? "danger" : "secondary"}>
                  {thread.priority === "urgent"
                    ? t("officer.filterUrgent")
                    : t("officer.filterNormal")}
                </Badge>
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-krishi-ink/65 dark:text-krishi-dark-text/65">
                {lang === "bn" ? thread.subjectBn : thread.subjectEn}
              </p>
              <p className="mt-1 text-xs text-krishi-ink/45">
                {formatRelativeTime(thread.createdAt, lang)}
              </p>
            </button>
          ))}
        </div>

        {selected ? (
          <div className="flex flex-col rounded-xl border border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
            <div className="border-b border-krishi-mist p-4 dark:border-krishi-dark-border">
              <h2 className="font-semibold">
                {lang === "bn" ? selected.subjectBn : selected.subjectEn}
              </h2>
              <p className="mt-1 text-sm text-krishi-ink/60">
                {lang === "bn" ? selected.farmNameBn : selected.farmNameEn}
              </p>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4" style={{ minHeight: 240 }}>
              {selected.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "max-w-[85%] rounded-xl px-4 py-2.5 text-sm",
                    msg.from === "officer"
                      ? "ml-auto bg-krishi-soil/10 text-krishi-ink dark:bg-krishi-sun/15"
                      : "bg-krishi-mist/60 dark:bg-krishi-dark-border"
                  )}
                >
                  {lang === "bn" ? msg.textBn : msg.textEn}
                </div>
              ))}
            </div>
            {selected.status === "open" && (
              <div className="border-t border-krishi-mist p-4 dark:border-krishi-dark-border">
                <div className="flex gap-2">
                  <Input
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    placeholder={t("officer.typeReply")}
                    onKeyDown={(e) => e.key === "Enter" && sendReply()}
                  />
                  <Button
                    className="shrink-0 bg-krishi-soil"
                    onClick={sendReply}
                    aria-label={t("officer.sendReply")}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={markResolved}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {t("officer.markResolved")}
                </Button>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
