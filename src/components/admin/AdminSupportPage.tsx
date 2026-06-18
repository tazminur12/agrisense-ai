"use client";

import { useMemo, useState } from "react";
import {
  Send,
  Search,
  LifeBuoy,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  User,
  Headphones,
  CreditCard,
  Bot,
  Store,
  HelpCircle,
} from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/components/admin/AdminShared";
import { adminTickets, adminTeam, type AdminTicket } from "@/components/admin/admin-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatLogTimestamp, formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { TicketPriority, TicketStatus } from "@/types/admin";
import type { TranslationKey } from "@/lib/translations";

const PRIORITY_VARIANT: Record<
  TicketPriority,
  "danger" | "warning" | "secondary"
> = {
  urgent: "danger",
  normal: "warning",
  low: "secondary",
};

const PRIORITY_LABEL: Record<TicketPriority, TranslationKey> = {
  urgent: "admin.priorityUrgent",
  normal: "admin.priorityNormal",
  low: "admin.priorityLow",
};

const STATUS_KEYS: Record<TicketStatus, TranslationKey> = {
  open: "admin.ticketOpen",
  in_progress: "admin.ticketInProgress",
  resolved: "admin.ticketResolved",
};

const STATUS_VARIANT: Record<TicketStatus, "warning" | "default" | "success"> = {
  open: "warning",
  in_progress: "default",
  resolved: "success",
};

const CATEGORY_LABEL: Record<string, TranslationKey> = {
  billing: "admin.categoryBilling",
  ai: "admin.categoryAi",
  marketplace: "admin.categoryMarketplace",
  general: "admin.categoryGeneral",
};

const CATEGORY_ICON: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  billing: CreditCard,
  ai: Bot,
  marketplace: Store,
  general: HelpCircle,
};

export function AdminSupportPage() {
  const { lang, t } = useLanguage();
  const [tickets, setTickets] = useState(adminTickets);
  const [selected, setSelected] = useState<AdminTicket | null>(null);
  const [reply, setReply] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const stats = useMemo(
    () => ({
      open: tickets.filter((tk) => tk.status === "open").length,
      inProgress: tickets.filter((tk) => tk.status === "in_progress").length,
      resolved: tickets.filter((tk) => tk.status === "resolved").length,
      urgent: tickets.filter((tk) => tk.priority === "urgent").length,
    }),
    [tickets]
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return tickets
      .filter((tk) => {
        const matchSearch =
          !q ||
          tk.userName.toLowerCase().includes(q) ||
          tk.subject.toLowerCase().includes(q) ||
          tk.id.toLowerCase().includes(q);
        const matchStatus =
          statusFilter === "all" || tk.status === statusFilter;
        const matchPriority =
          priorityFilter === "all" || tk.priority === priorityFilter;
        return matchSearch && matchStatus && matchPriority;
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }, [tickets, search, statusFilter, priorityFilter]);

  const updateTicket = (id: string, patch: Partial<AdminTicket>) => {
    setTickets((prev) =>
      prev.map((tk) => (tk.id === id ? { ...tk, ...patch } : tk))
    );
    if (selected?.id === id) {
      setSelected((s) => (s ? { ...s, ...patch } : null));
    }
  };

  const sendReply = () => {
    if (!selected || !reply.trim()) return;
    const msgId = `m-${Date.now()}`;
    const newMsg = {
      id: msgId,
      from: "admin" as const,
      text: reply.trim(),
      at: new Date().toISOString(),
    };
    const updated = {
      status: "in_progress" as TicketStatus,
      messages: [...selected.messages, newMsg],
    };
    updateTicket(selected.id, updated);
    setReply("");
    toast.success(t("admin.replySent"));
  };

  const assignTicket = (id: string, assignee: string) => {
    updateTicket(id, { assignee });
    toast.success(t("admin.ticketAssigned"));
  };

  const changeStatus = (id: string, status: TicketStatus) => {
    updateTicket(id, { status });
    toast.success(t("admin.ticketStatusUpdated"));
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navSupport")}
        description={t("admin.supportDesc")}
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatMini
          icon={AlertCircle}
          label={t("admin.ticketsOpenCount")}
          value={formatNumber(stats.open, lang)}
          accent="bg-krishi-sun/20 text-krishi-soil"
        />
        <StatMini
          icon={Clock}
          label={t("admin.ticketsInProgressCount")}
          value={formatNumber(stats.inProgress, lang)}
          accent="bg-krishi-leaf/10 text-krishi-leaf"
        />
        <StatMini
          icon={CheckCircle2}
          label={t("admin.ticketsResolvedCount")}
          value={formatNumber(stats.resolved, lang)}
          accent="bg-krishi-sprout/20 text-krishi-canopy dark:text-krishi-sprout"
        />
        <StatMini
          icon={LifeBuoy}
          label={t("admin.ticketsUrgentCount")}
          value={formatNumber(stats.urgent, lang)}
          accent="bg-krishi-danger/10 text-krishi-danger"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Ticket list */}
        <Card className="overflow-hidden shadow-sm lg:col-span-2">
          <CardHeader className="space-y-3 border-b border-krishi-mist bg-krishi-mist/30 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-border/30">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40 dark:text-krishi-dark-text/40" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("admin.searchTickets")}
                className="bg-white pl-9 dark:bg-krishi-dark-surface"
              />
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="flex-1 bg-white dark:bg-krishi-dark-surface">
                  <SelectValue placeholder={t("admin.filterStatus")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("admin.filterAll")}</SelectItem>
                  <SelectItem value="open">{t("admin.ticketOpen")}</SelectItem>
                  <SelectItem value="in_progress">
                    {t("admin.ticketInProgress")}
                  </SelectItem>
                  <SelectItem value="resolved">
                    {t("admin.ticketResolved")}
                  </SelectItem>
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="flex-1 bg-white dark:bg-krishi-dark-surface">
                  <SelectValue placeholder={t("admin.colPriority")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("admin.filterAll")}</SelectItem>
                  <SelectItem value="urgent">
                    {t("admin.priorityUrgent")}
                  </SelectItem>
                  <SelectItem value="normal">
                    {t("admin.priorityNormal")}
                  </SelectItem>
                  <SelectItem value="low">{t("admin.priorityLow")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
              {formatNumber(filtered.length, lang)} {t("admin.ticketsListed")}
            </p>
          </CardHeader>

          <CardContent className="max-h-[520px] space-y-2 overflow-y-auto p-3">
            {filtered.length === 0 ? (
              <EmptyState message={t("admin.noTicketsFound")} />
            ) : (
              filtered.map((tk) => {
                const CatIcon = CATEGORY_ICON[tk.category] ?? HelpCircle;
                const isSelected = selected?.id === tk.id;
                return (
                  <button
                    key={tk.id}
                    type="button"
                    onClick={() => setSelected(tk)}
                    className={cn(
                      "w-full rounded-xl border p-3 text-left transition-colors",
                      isSelected
                        ? "border-krishi-leaf bg-krishi-leaf/10 shadow-sm dark:border-krishi-leaf/50"
                        : "border-krishi-mist bg-white hover:bg-krishi-mist/30 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:hover:bg-krishi-dark-border/30"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-krishi-canopy/10 text-sm font-semibold text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                        {tk.userName.charAt(0)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="truncate text-sm font-medium">
                            {tk.subject}
                          </p>
                          <Badge
                            variant={PRIORITY_VARIANT[tk.priority]}
                            className="shrink-0 text-[10px]"
                          >
                            {t(PRIORITY_LABEL[tk.priority])}
                          </Badge>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
                          {tk.userName}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          <Badge
                            variant={STATUS_VARIANT[tk.status]}
                            className="text-[10px]"
                          >
                            {t(STATUS_KEYS[tk.status])}
                          </Badge>
                          <span className="inline-flex items-center gap-1 rounded-full bg-krishi-mist/60 px-2 py-0.5 text-[10px] text-krishi-ink/60 dark:bg-krishi-dark-border dark:text-krishi-dark-text/60">
                            <CatIcon className="h-3 w-3" />
                            {t(CATEGORY_LABEL[tk.category] ?? "admin.categoryGeneral")}
                          </span>
                          <span className="text-[10px] text-krishi-ink/40 dark:text-krishi-dark-text/40">
                            {formatLogTimestamp(tk.createdAt, lang)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </CardContent>
        </Card>

        {/* Conversation panel */}
        <Card className="flex flex-col overflow-hidden shadow-sm lg:col-span-3">
          {selected ? (
            <>
              <CardHeader className="border-b border-krishi-mist bg-krishi-mist/20 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold">{selected.subject}</h3>
                      <Badge variant={STATUS_VARIANT[selected.status]}>
                        {t(STATUS_KEYS[selected.status])}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                      {selected.userName} · {formatLogTimestamp(selected.createdAt, lang)}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <Badge variant={PRIORITY_VARIANT[selected.priority]}>
                        {t(PRIORITY_LABEL[selected.priority])}
                      </Badge>
                      <span className="inline-flex items-center gap-1 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                        {(() => {
                          const Icon = CATEGORY_ICON[selected.category] ?? HelpCircle;
                          return <Icon className="h-3.5 w-3.5" />;
                        })()}
                        {t(CATEGORY_LABEL[selected.category] ?? "admin.categoryGeneral")}
                      </span>
                      <code className="rounded bg-krishi-mist px-1.5 py-0.5 font-mono text-[10px] dark:bg-krishi-dark-border">
                        {selected.id}
                      </code>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Select
                      value={selected.assignee ?? ""}
                      onValueChange={(v) => assignTicket(selected.id, v)}
                    >
                      <SelectTrigger className="h-9 w-full bg-white sm:w-40 dark:bg-krishi-dark-surface">
                        <SelectValue placeholder={t("admin.assignTo")} />
                      </SelectTrigger>
                      <SelectContent>
                        {adminTeam.map((member) => (
                          <SelectItem key={member} value={member}>
                            {member}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {selected.status !== "resolved" && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-1"
                        onClick={() => changeStatus(selected.id, "resolved")}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {t("admin.markResolved")}
                      </Button>
                    )}
                    {selected.status === "open" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          changeStatus(selected.id, "in_progress")
                        }
                      >
                        {t("admin.markInProgress")}
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col p-0">
                <div className="min-h-[300px] flex-1 space-y-4 overflow-y-auto p-4">
                  {selected.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={cn(
                        "flex gap-2",
                        msg.from === "admin" ? "flex-row-reverse" : "flex-row"
                      )}
                    >
                      <div
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                          msg.from === "admin"
                            ? "bg-krishi-canopy/15 text-krishi-canopy dark:bg-krishi-leaf/20 dark:text-krishi-sprout"
                            : "bg-krishi-mist dark:bg-krishi-dark-border"
                        )}
                      >
                        {msg.from === "admin" ? (
                          <Headphones className="h-4 w-4" />
                        ) : (
                          <User className="h-4 w-4" />
                        )}
                      </div>
                      <div
                        className={cn(
                          "max-w-[80%] space-y-1",
                          msg.from === "admin" ? "items-end text-right" : ""
                        )}
                      >
                        <p className="text-[10px] font-medium uppercase tracking-wide text-krishi-ink/40 dark:text-krishi-dark-text/40">
                          {msg.from === "admin"
                            ? t("admin.messageFromAdmin")
                            : t("admin.messageFromUser")}
                        </p>
                        <div
                          className={cn(
                            "rounded-xl px-3 py-2 text-sm leading-relaxed",
                            msg.from === "admin"
                              ? "bg-krishi-canopy text-white dark:bg-krishi-leaf"
                              : "bg-krishi-mist/70 text-krishi-ink dark:bg-krishi-dark-border dark:text-krishi-dark-text"
                          )}
                        >
                          {msg.text}
                        </div>
                        <p className="text-[10px] text-krishi-ink/40 dark:text-krishi-dark-text/40">
                          {formatLogTimestamp(msg.at, lang)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {selected.status !== "resolved" && (
                  <div className="flex gap-2 border-t border-krishi-mist p-3 dark:border-krishi-dark-border">
                    <Input
                      value={reply}
                      onChange={(e) => setReply(e.target.value)}
                      placeholder={t("admin.typeReply")}
                      className="bg-white dark:bg-krishi-dark-surface"
                      onKeyDown={(e) => e.key === "Enter" && sendReply()}
                    />
                    <Button
                      size="icon"
                      className="shrink-0"
                      onClick={sendReply}
                      disabled={!reply.trim()}
                    >
                      <Send className="h-4 w-4" />
                      <span className="sr-only">{t("admin.sendReply")}</span>
                    </Button>
                  </div>
                )}
              </CardContent>
            </>
          ) : (
            <CardContent className="flex flex-1 flex-col items-center justify-center py-20 text-center">
              <MessageSquare className="mb-4 h-12 w-12 text-krishi-ink/15 dark:text-krishi-dark-text/15" />
              <p className="text-sm font-medium text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("admin.selectTicket")}
              </p>
              <p className="mt-1 text-xs text-krishi-ink/40 dark:text-krishi-dark-text/40">
                {t("admin.selectTicketHint")}
              </p>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}

function StatMini({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-4">
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            accent
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {label}
          </p>
          <p className="font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <LifeBuoy className="mb-3 h-10 w-10 text-krishi-ink/20 dark:text-krishi-dark-text/20" />
      <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
        {message}
      </p>
    </div>
  );
}
