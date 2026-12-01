"use client";

import { useEffect, useMemo, useState } from "react";
import { MessageSquarePlus, Search } from "lucide-react";
import { toast } from "sonner";
import { AdvisoryConversationPanel } from "@/components/advisory/AdvisoryConversationPanel";
import { AdvisoryThreadCard } from "@/components/advisory/AdvisoryThreadCard";
import type { AdvisoryCategory } from "@/components/officer/officer-data";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAdvisory } from "@/context/AdvisoryContext";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";
import type { TranslationKey } from "@/lib/translations";
import { cn } from "@/lib/utils";

type Filter = "all" | "active" | "awaiting_me" | "resolved";

const CATEGORIES: { value: AdvisoryCategory; labelKey: TranslationKey }[] = [
  { value: "disease", labelKey: "advice.catDisease" },
  { value: "fertilizer", labelKey: "advice.catFertilizer" },
  { value: "weather", labelKey: "advice.catWeather" },
  { value: "pest", labelKey: "advice.catPest" },
  { value: "storage", labelKey: "advice.catStorage" },
  { value: "general", labelKey: "advice.catGeneral" },
];

export function FarmerAdvicePage() {
  const { t, lang } = useLanguage();
  const {
    threads,
    sendMessage,
    reopenThread,
    rateOutcome,
    createThread,
    markRead,
    farmerUnreadCount,
  } = useAdvisory();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [reply, setReply] = useState("");
  const [mobileChatOpen, setMobileChatOpen] = useState(false);
  const [composeOpen, setComposeOpen] = useState(false);
  const [newSubject, setNewSubject] = useState("");
  const [newBody, setNewBody] = useState("");
  const [newCategory, setNewCategory] = useState<AdvisoryCategory>("general");

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return [...threads]
      .filter((thread) => {
        if (filter === "active" && thread.status === "resolved") return false;
        if (filter === "awaiting_me" && thread.status !== "awaiting_farmer") return false;
        if (filter === "resolved" && thread.status !== "resolved") return false;
        if (!q) return true;
        const subject = lang === "bn" ? thread.subjectBn : thread.subjectEn;
        const officer = lang === "bn" ? thread.officerNameBn : thread.officerNameEn;
        return (
          subject.toLowerCase().includes(q) || officer.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }, [threads, filter, search, lang]);

  useEffect(() => {
    if (!selectedId && filtered[0]) setSelectedId(filtered[0].id);
  }, [filtered, selectedId]);

  const selected = threads.find((th) => th.id === selectedId) ?? null;

  useEffect(() => {
    if (selectedId) markRead(selectedId, "farmer");
  }, [selectedId, markRead]);

  function selectThread(id: string) {
    setSelectedId(id);
    setMobileChatOpen(true);
    markRead(id, "farmer");
  }

  function sendReply() {
    if (!selectedId || !reply.trim()) return;
    sendMessage({ threadId: selectedId, from: "farmer", text: reply, kind: "text" });
    setReply("");
    toast.success(t("advice.messageSent"));
  }

  function handleCreate() {
    const thread = createThread({
      subjectBn: newSubject,
      subjectEn: newSubject,
      category: newCategory,
      body: newBody,
      priority: newCategory === "disease" || newCategory === "pest" ? "urgent" : "normal",
    });
    if (!thread) {
      toast.error(t("advice.createError"));
      return;
    }
    setComposeOpen(false);
    setNewSubject("");
    setNewBody("");
    setNewCategory("general");
    setSelectedId(thread.id);
    setMobileChatOpen(true);
    toast.success(t("advice.threadCreated"));
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
            <MessageSquarePlus className="h-5 w-5 text-krishi-canopy dark:text-krishi-sprout" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text md:text-3xl">
              {t("advice.farmerTitle")}
            </h1>
            <p className="mt-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70 md:text-base">
              {t("advice.farmerDesc")}
              {farmerUnreadCount > 0 ? (
                <span className="ml-2 font-medium text-krishi-leaf">
                  · {formatNumber(farmerUnreadCount, lang)} {t("advice.unread")}
                </span>
              ) : null}
            </p>
          </div>
        </div>
        <Button
          size="lg"
          className="shrink-0"
          onClick={() => setComposeOpen(true)}
        >
          <MessageSquarePlus className="h-5 w-5" />
          {t("advice.newThread")}
        </Button>
      </header>

      <div className="grid gap-5 lg:grid-cols-[minmax(300px,360px)_1fr] lg:items-stretch">
        <div
          className={cn(
            "space-y-4 rounded-2xl border border-krishi-mist/80 bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5",
            mobileChatOpen && selected ? "hidden lg:block" : "block"
          )}
        >
          <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)}>
            <TabsList className="grid h-auto w-full grid-cols-2 gap-1 sm:grid-cols-4">
              <TabsTrigger value="all" className="min-h-10 text-xs sm:text-sm">
                {t("officer.filterAll")}
              </TabsTrigger>
              <TabsTrigger value="active" className="min-h-10 text-xs sm:text-sm">
                {t("advice.filterActive")}
              </TabsTrigger>
              <TabsTrigger value="awaiting_me" className="min-h-10 text-xs sm:text-sm">
                {t("advice.filterAwaitingMe")}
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
              placeholder={t("advice.searchPlaceholder")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="max-h-[calc(100vh-20rem)] space-y-2.5 overflow-y-auto lg:max-h-[calc(100vh-18rem)]">
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-krishi-mist px-4 py-12 text-center dark:border-krishi-dark-border">
                <p className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {t("advice.emptyTitle")}
                </p>
                <p className="mt-1 text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                  {t("advice.emptyDesc")}
                </p>
                <Button className="mt-4" onClick={() => setComposeOpen(true)}>
                  {t("advice.newThread")}
                </Button>
              </div>
            ) : (
              filtered.map((thread) => (
                <AdvisoryThreadCard
                  key={thread.id}
                  thread={thread}
                  selected={selectedId === thread.id}
                  onSelect={() => selectThread(thread.id)}
                  viewer="farmer"
                />
              ))
            )}
          </div>
        </div>

        <div className={cn(mobileChatOpen && selected ? "block" : "hidden lg:block")}>
          {selected ? (
            <AdvisoryConversationPanel
              thread={selected}
              viewer="farmer"
              reply={reply}
              onReplyChange={setReply}
              onSend={sendReply}
              onReopen={() => {
                reopenThread(selected.id);
                toast.success(t("advice.reopened"));
              }}
              onRateOutcome={(rating) => {
                rateOutcome(selected.id, rating);
                toast.success(t("advice.outcomeThanks"));
              }}
              onBack={() => setMobileChatOpen(false)}
            />
          ) : (
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-krishi-mist bg-krishi-rice/20 px-6 text-center dark:border-krishi-dark-border">
              <p className="font-semibold">{t("advice.selectTitle")}</p>
              <p className="mt-2 text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
                {t("advice.selectDesc")}
              </p>
            </div>
          )}
        </div>
      </div>

      <Dialog open={composeOpen} onOpenChange={setComposeOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{t("advice.newThread")}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="advice-subject">{t("advice.subjectLabel")}</Label>
              <Input
                id="advice-subject"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                placeholder={t("advice.subjectPlaceholder")}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label>{t("advice.categoryLabel")}</Label>
              <Select
                value={newCategory}
                onValueChange={(v) => setNewCategory(v as AdvisoryCategory)}
              >
                <SelectTrigger className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c.value} value={c.value}>
                      {t(c.labelKey)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="advice-body">{t("advice.messageLabel")}</Label>
              <Textarea
                id="advice-body"
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                placeholder={t("advice.messagePlaceholder")}
                rows={4}
                className="min-h-[100px] resize-none"
              />
            </div>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setComposeOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button
              onClick={handleCreate}
              disabled={!newSubject.trim() || !newBody.trim()}
            >
              {t("advice.send")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
