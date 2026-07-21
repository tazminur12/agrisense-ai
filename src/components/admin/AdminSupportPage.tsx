"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  LifeBuoy,
  Search,
  Ticket,
} from "lucide-react";
import { AdminTicketListCard } from "@/components/admin/AdminTicketListCard";
import { AdminPageHeader, AdminPagination } from "@/components/admin/AdminShared";
import { loadAdminTickets, type AdminTicket } from "@/components/admin/admin-data";
import { CATEGORY_LABEL } from "@/components/admin/admin-support-ui";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { TicketPriority, TicketStatus } from "@/types/admin";

const PAGE_SIZE = 6;

type QuickTab = "open" | "in_progress" | "resolved" | "urgent" | "all";

export function AdminSupportPage() {
  const { lang, t } = useLanguage();
  const [tickets, setTickets] = useState<AdminTicket[]>([]);
  const [quickTab, setQuickTab] = useState<QuickTab>("open");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setTickets(loadAdminTickets());
  }, []);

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
          tk.subjectEn.toLowerCase().includes(q) ||
          tk.id.toLowerCase().includes(q) ||
          tk.userEmail.toLowerCase().includes(q);
        const matchTab =
          quickTab === "all" ||
          (quickTab === "urgent"
            ? tk.priority === "urgent"
            : tk.status === (quickTab as TicketStatus));
        const matchCategory =
          categoryFilter === "all" || tk.category === categoryFilter;
        const matchPriority =
          priorityFilter === "all" || tk.priority === (priorityFilter as TicketPriority);
        return matchSearch && matchTab && matchCategory && matchPriority;
      })
      .sort(
        (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
  }, [tickets, search, quickTab, categoryFilter, priorityFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const quickTabs: {
    id: QuickTab;
    label: string;
    count: number;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "open", label: t("admin.ticketOpen"), count: stats.open, icon: AlertCircle },
    {
      id: "in_progress",
      label: t("admin.ticketInProgress"),
      count: stats.inProgress,
      icon: Clock,
    },
    {
      id: "resolved",
      label: t("admin.ticketResolved"),
      count: stats.resolved,
      icon: CheckCircle2,
    },
    { id: "urgent", label: t("admin.priorityUrgent"), count: stats.urgent, icon: LifeBuoy },
    { id: "all", label: t("admin.filterAll"), count: tickets.length, icon: Ticket },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navSupport")}
        description={t("admin.supportDescExtended")}
      />

      <section className="relative overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div
          className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-krishi-leaf/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-krishi-sun/15 blur-3xl"
          aria-hidden
        />
        <div className="relative border-b border-krishi-mist/80 bg-krishi-rice/40 px-5 py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-krishi-soil dark:text-krishi-sun">
            <LifeBuoy className="h-3.5 w-3.5" />
            {t("admin.supportPlatformBadge")}
          </div>
        </div>
        <div className="relative grid gap-4 p-5 sm:grid-cols-2 sm:p-8 xl:grid-cols-4">
          <HeroStat
            label={t("admin.ticketsOpenCount")}
            value={formatNumber(stats.open, lang)}
            hint={t("admin.supportOpenHint")}
            accent="text-krishi-soil dark:text-krishi-sun"
          />
          <HeroStat
            label={t("admin.ticketsInProgressCount")}
            value={formatNumber(stats.inProgress, lang)}
            hint={t("admin.supportProgressHint")}
            accent="text-krishi-leaf"
          />
          <HeroStat
            label={t("admin.ticketsResolvedCount")}
            value={formatNumber(stats.resolved, lang)}
            hint={t("admin.supportResolvedHint")}
            accent="text-krishi-canopy dark:text-krishi-sprout"
          />
          <HeroStat
            label={t("admin.ticketsUrgentCount")}
            value={formatNumber(stats.urgent, lang)}
            hint={t("admin.supportUrgentHint")}
            accent="text-krishi-danger"
          />
        </div>
      </section>

      <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm">
        <CardHeader className="space-y-4 border-b border-krishi-mist bg-krishi-rice/50 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-krishi-ink/45 dark:text-krishi-dark-text/45">
              {t("admin.supportQueueLabel")}
            </p>
            <div className="flex flex-wrap gap-2">
              {quickTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setQuickTab(tab.id);
                      setPage(1);
                    }}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                      quickTab === tab.id
                        ? "border-krishi-canopy bg-krishi-canopy text-white dark:border-krishi-leaf dark:bg-krishi-leaf"
                        : "border-krishi-mist bg-white text-krishi-ink/70 hover:border-krishi-leaf/50 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text/70"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                    <span className="font-mono text-xs opacity-80">
                      {formatNumber(tab.count, lang)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40" />
              <Input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder={t("admin.searchTickets")}
                className="rounded-xl bg-white pl-9 dark:bg-krishi-dark-surface"
              />
            </div>
            <Select
              value={categoryFilter}
              onValueChange={(v) => {
                setCategoryFilter(v);
                setPage(1);
              }}
            >
              <SelectTrigger className="w-full rounded-xl bg-white sm:w-44 dark:bg-krishi-dark-surface">
                <SelectValue placeholder={t("admin.ticketCategoryFilter")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("admin.filterAll")}</SelectItem>
                {(Object.keys(CATEGORY_LABEL) as (keyof typeof CATEGORY_LABEL)[]).map(
                  (cat) => (
                    <SelectItem key={cat} value={cat}>
                      {t(CATEGORY_LABEL[cat])}
                    </SelectItem>
                  )
                )}
              </SelectContent>
            </Select>
            <Select
              value={priorityFilter}
              onValueChange={(v) => {
                setPriorityFilter(v);
                setPage(1);
              }}
            >
              <SelectTrigger className="w-full rounded-xl bg-white sm:w-40 dark:bg-krishi-dark-surface">
                <SelectValue placeholder={t("admin.colPriority")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("admin.filterAll")}</SelectItem>
                <SelectItem value="urgent">{t("admin.priorityUrgent")}</SelectItem>
                <SelectItem value="normal">{t("admin.priorityNormal")}</SelectItem>
                <SelectItem value="low">{t("admin.priorityLow")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent className="p-4">
          {paged.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <LifeBuoy className="mb-3 h-10 w-10 text-krishi-ink/20" />
              <p className="text-sm text-krishi-ink/50">{t("admin.noTicketsFound")}</p>
            </div>
          ) : (
            <>
              <div className="grid gap-4 lg:grid-cols-2">
                {paged.map((ticket) => (
                  <AdminTicketListCard
                    key={ticket.id}
                    ticket={ticket}
                    priority={ticket.priority === "urgent" && ticket.status === "open"}
                  />
                ))}
              </div>
              <AdminPagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
                label={`${formatNumber(filtered.length, lang)} ${t("admin.ticketsListed")}`}
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function HeroStat({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: string;
  hint: string;
  accent: string;
}) {
  return (
    <div className="rounded-xl border border-krishi-mist/60 bg-white/80 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50">
      <p className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">{label}</p>
      <p className={cn("mt-1 font-mono text-3xl font-semibold", accent)}>{value}</p>
      <p className="mt-1 text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">{hint}</p>
    </div>
  );
}
