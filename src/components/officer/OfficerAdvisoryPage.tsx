"use client";

import { useEffect, useMemo, useState } from "react";
import { MessageSquare, Search } from "lucide-react";
import { toast } from "sonner";
import { isAdvisoryActive } from "@/components/officer/officer-data";
import { AdvisoryConversationPanel } from "@/components/advisory/AdvisoryConversationPanel";
import { AdvisoryThreadCard } from "@/components/advisory/AdvisoryThreadCard";
import { OfficerPageHeader, OfficerStatCard } from "@/components/officer/OfficerShared";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAdvisory } from "@/context/AdvisoryContext";
import { formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

type AdvisoryFilter =
  | "all"
  | "awaiting_officer"
  | "awaiting_farmer"
  | "resolved"
  | "urgent";

export function OfficerAdvisoryPage() {
  const { t, lang } = useLanguage();
  const {
    threads,
    sendMessage,
    setStatus,
    reopenThread,
    requestFollowUp,
    markRead,
    officerUnreadCount,
  } = useAdvisory();
  const [selectedId, setSelectedId] = useState<string | null>(threads[0]?.id ?? null);
  const [filter, setFilter] = useState<AdvisoryFilter>("all");
  const [search, setSearch] = useState("");
  const [reply, setReply] = useState("");
  const [mobileChatOpen, setMobileChatOpen] = useState(false);

  const stats = useMemo(() => {
    const awaitingOfficer = threads.filter((th) => th.status === "awaiting_officer").length;
    const urgent = threads.filter(
      (th) => isAdvisoryActive(th.status) && th.priority === "urgent"
    ).length;
    const resolved = threads.filter((th) => th.status === "resolved").length;
    const messages = threads.reduce((sum, th) => sum + th.messages.length, 0);
    return { awaitingOfficer, urgent, resolved, messages, unread: officerUnreadCount };
  }, [threads, officerUnreadCount]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return [...threads]
      .filter((thread) => {
        if (filter === "awaiting_officer" && thread.status !== "awaiting_officer") return false;
        if (filter === "awaiting_farmer" && thread.status !== "awaiting_farmer") return false;
        if (filter === "resolved" && thread.status !== "resolved") return false;
        if (
          filter === "urgent" &&
          (thread.priority !== "urgent" || !isAdvisoryActive(thread.status))
        )
          return false;
        if (!q) return true;
        const name = lang === "bn" ? thread.farmerNameBn : thread.farmerNameEn;
        const subject = lang === "bn" ? thread.subjectBn : thread.subjectEn;
        return name.toLowerCase().includes(q) || subject.toLowerCase().includes(q);
      })
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }, [threads, filter, search, lang]);

  const selected = threads.find((th) => th.id === selectedId) ?? null;

  useEffect(() => {
    if (selectedId) markRead(selectedId, "officer");
  }, [selectedId, markRead]);

  function selectThread(id: string) {
    setSelectedId(id);
    setMobileChatOpen(true);
    markRead(id, "officer");
  }

  function sendReply() {
    if (!selectedId || !reply.trim()) return;
    if (!sendMessage({ threadId: selectedId, from: "officer", text: reply, kind: "advice" })) {
      return;
    }
    setReply("");
    toast.success(t("advice.replySent"));
  }

  function markResolved() {
    if (!selected) return;
    setStatus(selected.id, "resolved");
    toast.success(t("advice.markedResolved"));
  }

  function handleReopen() {
    if (!selected) return;
    reopenThread(selected.id);
    toast.success(t("advice.reopened"));
  }

  function handleFollowUp() {
    if (!selected) return;
    requestFollowUp(selected.id, 2);
    toast.success(t("advice.followUpSent"));
  }

  return (
    <div className="space-y-6">
      <OfficerPageHeader
        title={t("officer.navAdvisory")}
        description={t("officer.advisoryDescExtended")}
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <OfficerStatCard
          label={t("advice.statAwaitingYou")}
          value={formatNumber(stats.awaitingOfficer, lang)}
          alert={stats.awaitingOfficer > 0}
        />
        <OfficerStatCard
          label={t("officer.advisoryStatUrgent")}
          value={formatNumber(stats.urgent, lang)}
          alert={stats.urgent > 0}
        />
        <OfficerStatCard
          label={t("advice.statUnread")}
          value={formatNumber(stats.unread, lang)}
          alert={stats.unread > 0}
        />
        <OfficerStatCard
          label={t("officer.advisoryStatResolved")}
          value={formatNumber(stats.resolved, lang)}
        />
        <OfficerStatCard
          label={t("officer.advisoryStatMessages")}
          value={formatNumber(stats.messages, lang)}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(300px,360px)_1fr] lg:items-stretch">
        <div
          className={cn(
            "space-y-4 rounded-2xl border border-krishi-mist/80 bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5",
            mobileChatOpen && selected ? "hidden lg:block" : "block"
          )}
        >
          <h2 className="flex items-center gap-2 text-base font-bold text-krishi-ink dark:text-krishi-dark-text">
            <MessageSquare className="h-5 w-5 text-krishi-soil dark:text-krishi-sun" />
            {t("officer.advisoryInboxLabel")}
            <span className="font-data text-sm font-normal text-krishi-ink/50 dark:text-krishi-dark-text/50">
              ({formatNumber(filtered.length, lang)})
            </span>
          </h2>

          <Tabs value={filter} onValueChange={(v) => setFilter(v as AdvisoryFilter)}>
            <TabsList className="grid h-auto w-full grid-cols-2 gap-1 sm:grid-cols-3 xl:grid-cols-5">
              <TabsTrigger value="all" className="min-h-10 text-xs sm:text-sm">
                {t("officer.filterAll")}
              </TabsTrigger>
              <TabsTrigger value="awaiting_officer" className="min-h-10 text-xs sm:text-sm">
                {t("advice.filterNeedsReply")}
              </TabsTrigger>
              <TabsTrigger value="awaiting_farmer" className="min-h-10 text-xs sm:text-sm">
                {t("advice.filterWaitingFarmer")}
              </TabsTrigger>
              <TabsTrigger value="urgent" className="min-h-10 text-xs sm:text-sm">
                {t("officer.filterUrgent")}
              </TabsTrigger>
              <TabsTrigger value="resolved" className="min-h-10 text-xs sm:text-sm">
                {t("advice.statusResolved")}
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40" />
            <Input
              className="h-11 rounded-xl pl-9"
              placeholder={t("officer.advisorySearch")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="max-h-[calc(100vh-20rem)] space-y-2.5 overflow-y-auto pr-0.5 lg:max-h-[calc(100vh-18rem)]">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-krishi-mist py-12 text-center dark:border-krishi-dark-border">
                <MessageSquare className="h-10 w-10 text-krishi-leaf/40" />
                <p className="mt-4 font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {t("officer.advisoryEmptyTitle")}
                </p>
                <p className="mt-1 max-w-xs text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                  {t("officer.advisoryEmptyDesc")}
                </p>
              </div>
            ) : (
              filtered.map((thread) => (
                <AdvisoryThreadCard
                  key={thread.id}
                  thread={thread}
                  selected={selectedId === thread.id}
                  onSelect={() => selectThread(thread.id)}
                  viewer="officer"
                />
              ))
            )}
          </div>
        </div>

        <div className={cn(mobileChatOpen && selected ? "block" : "hidden lg:block")}>
          {selected ? (
            <AdvisoryConversationPanel
              thread={selected}
              viewer="officer"
              reply={reply}
              onReplyChange={setReply}
              onSend={sendReply}
              onResolve={markResolved}
              onReopen={handleReopen}
              onRequestFollowUp={handleFollowUp}
              onBack={() => setMobileChatOpen(false)}
            />
          ) : (
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-krishi-mist bg-krishi-rice/20 px-6 text-center dark:border-krishi-dark-border dark:bg-krishi-dark-surface/30">
              <MessageSquare className="h-12 w-12 text-krishi-soil/30 dark:text-krishi-sun/30" />
              <p className="mt-4 font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {t("officer.advisorySelectTitle")}
              </p>
              <p className="mt-2 max-w-sm text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                {t("officer.advisorySelectDesc")}
              </p>
              {filtered[0] ? (
                <Button
                  className="mt-6 h-11 bg-krishi-soil lg:hidden"
                  onClick={() => selectThread(filtered[0].id)}
                >
                  {t("officer.advisoryOpenFirst")}
                </Button>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
