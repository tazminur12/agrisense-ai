"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Headphones,
  LifeBuoy,
  Mail,
  MapPin,
  MessageSquare,
  RotateCcw,
  Send,
  User,
} from "lucide-react";
import { toast } from "sonner";
import {
  adminTeam,
  appendTicketMessage,
  getAdminTicketById,
  getTicketActivityLog,
  patchAdminTicket,
  type AdminTicket,
  type AdminTicketMessage,
} from "@/components/admin/admin-data";
import {
  CATEGORY_ICON,
  CATEGORY_LABEL,
  PRIORITY_LABEL,
  PRIORITY_VARIANT,
  STATUS_KEYS,
  STATUS_VARIANT,
} from "@/components/admin/admin-support-ui";
import { PLAN_LABEL, PLAN_VARIANT } from "@/components/admin/admin-user-ui";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  formatLogTimestamp,
  formatNumber,
  formatShortDate,
} from "@/lib/format-date";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";
import type { TicketStatus } from "@/types/admin";

interface AdminTicketDetailPageProps {
  ticketId: string;
}

export function AdminTicketDetailPage({ ticketId }: AdminTicketDetailPageProps) {
  const { lang, t } = useLanguage();
  const [ticket, setTicket] = useState<AdminTicket | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);

  const reload = () => {
    setTicket(getAdminTicketById(ticketId) ?? null);
  };

  useEffect(() => {
    reload();
    setLoaded(true);
  }, [ticketId]);

  const activity = useMemo(
    () => (ticket ? getTicketActivityLog(ticket.id) : []),
    [ticket]
  );

  const subject = ticket ? (lang === "bn" ? ticket.subject : ticket.subjectEn) : "";
  const district = ticket ? (lang === "bn" ? ticket.districtBn : ticket.districtEn) : "";

  const sendReply = () => {
    if (!ticket || !reply.trim()) return;
    setSending(true);
    const message: AdminTicketMessage = {
      id: `m-${Date.now()}`,
      from: "admin",
      text: reply.trim(),
      at: new Date().toISOString(),
      authorName: ticket.assignee ?? "Support Team",
    };
    appendTicketMessage(ticket.id, message);
    setReply("");
    reload();
    setSending(false);
    toast.success(t("admin.replySent"));
  };

  const assignTicket = (assignee: string) => {
    if (!ticket) return;
    patchAdminTicket(ticket.id, { assignee });
    reload();
    toast.success(t("admin.ticketAssigned"));
  };

  const changeStatus = (status: TicketStatus) => {
    if (!ticket) return;
    patchAdminTicket(ticket.id, { status, updatedAt: new Date().toISOString() });
    reload();
    toast.success(t("admin.ticketStatusUpdated"));
  };

  if (!loaded) {
    return (
      <div className="h-48 animate-pulse rounded-2xl bg-krishi-mist dark:bg-krishi-dark-border" />
    );
  }

  if (!ticket) {
    return (
      <div className="flex flex-col items-center py-20 text-center">
        <LifeBuoy className="mb-3 h-10 w-10 text-krishi-ink/20" />
        <p className="text-lg font-medium">{t("admin.ticketNotFound")}</p>
        <Button asChild variant="outline" className="mt-4 gap-2">
          <Link href="/admin/support">
            <ArrowLeft className="h-4 w-4" />
            {t("admin.ticketDetailBack")}
          </Link>
        </Button>
      </div>
    );
  }

  const CatIcon = CATEGORY_ICON[ticket.category];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="w-fit gap-2 text-krishi-ink/70 hover:text-krishi-canopy dark:text-krishi-dark-text/70"
        >
          <Link href="/admin/support">
            <ArrowLeft className="h-4 w-4" />
            {t("admin.ticketDetailBack")}
          </Link>
        </Button>
        <div className="flex flex-wrap gap-2">
          {ticket.status === "resolved" ? (
            <Button
              size="sm"
              variant="outline"
              className="gap-2"
              onClick={() => changeStatus("open")}
            >
              <RotateCcw className="h-4 w-4" />
              {t("admin.ticketReopen")}
            </Button>
          ) : (
            <>
              {ticket.status === "open" && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => changeStatus("in_progress")}
                >
                  {t("admin.markInProgress")}
                </Button>
              )}
              <Button
                size="sm"
                className="gap-2 bg-krishi-canopy"
                onClick={() => changeStatus("resolved")}
              >
                <CheckCircle2 className="h-4 w-4" />
                {t("admin.markResolved")}
              </Button>
            </>
          )}
        </div>
      </div>

      <section className="relative overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-krishi-leaf/10 blur-3xl"
          aria-hidden
        />
        <div className="border-b border-krishi-mist/80 bg-krishi-rice/40 px-5 py-3 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40 sm:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-krishi-soil dark:text-krishi-sun">
            <LifeBuoy className="h-3.5 w-3.5" />
            {t("admin.ticketDetailTitle")}
          </div>
        </div>
        <div className="relative px-5 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0 flex-1">
              <h1 className="text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text sm:text-2xl">
                {subject}
              </h1>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant={STATUS_VARIANT[ticket.status]}>
                  {t(STATUS_KEYS[ticket.status])}
                </Badge>
                <Badge variant={PRIORITY_VARIANT[ticket.priority]}>
                  {t(PRIORITY_LABEL[ticket.priority])}
                </Badge>
                <Badge variant="outline" className="gap-1">
                  <CatIcon className="h-3 w-3" />
                  {t(CATEGORY_LABEL[ticket.category])}
                </Badge>
                <code className="rounded bg-krishi-mist px-2 py-0.5 font-mono text-xs dark:bg-krishi-dark-border">
                  {ticket.id}
                </code>
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:items-end">
              <Select
                value={ticket.assignee ?? ""}
                onValueChange={(v) => assignTicket(v)}
              >
                <SelectTrigger className="h-10 w-full bg-white sm:w-48 dark:bg-krishi-dark-surface">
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
              <p className="text-xs text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("admin.ticketLastActivity")}: {formatRelativeTime(ticket.updatedAt, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard
          icon={MessageSquare}
          label={t("admin.ticketMessageCount")}
          value={formatNumber(ticket.messages.length, lang)}
        />
        <MetricCard
          icon={Clock}
          label={t("admin.colCreated")}
          value={formatShortDate(ticket.createdAt, lang)}
        />
        <MetricCard
          icon={Headphones}
          label={t("admin.ticketAssignedTo")}
          value={ticket.assignee ?? t("admin.ticketNoAssignee")}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Tabs defaultValue="conversation" className="space-y-4">
            <TabsList className="h-auto w-full justify-start gap-1 rounded-xl bg-krishi-mist/50 p-1 dark:bg-krishi-dark-border/50 sm:w-auto">
              <TabsTrigger value="conversation" className="rounded-lg px-4">
                {t("admin.ticketConversation")}
              </TabsTrigger>
              <TabsTrigger value="activity" className="rounded-lg px-4">
                {t("admin.ticketActivityTab")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="conversation" className="mt-0">
              <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm">
                <CardContent className="flex flex-col p-0">
                  <div className="max-h-[min(520px,60vh)] space-y-5 overflow-y-auto p-4 sm:p-6">
                    {ticket.messages.map((msg) => (
                      <MessageBubble
                        key={msg.id}
                        msg={msg}
                        userName={ticket.userName}
                        lang={lang}
                        t={t}
                      />
                    ))}
                  </div>

                  {ticket.status !== "resolved" ? (
                    <div className="border-t border-krishi-mist p-4 dark:border-krishi-dark-border">
                      <label htmlFor="ticket-reply" className="sr-only">
                        {t("admin.typeReply")}
                      </label>
                      <Textarea
                        id="ticket-reply"
                        value={reply}
                        onChange={(e) => setReply(e.target.value)}
                        placeholder={t("admin.typeReply")}
                        rows={3}
                        className="mb-3 resize-none rounded-xl bg-white dark:bg-krishi-dark-surface"
                      />
                      <div className="flex justify-end">
                        <Button
                          className="gap-2 bg-krishi-canopy"
                          onClick={sendReply}
                          disabled={!reply.trim() || sending}
                        >
                          <Send className="h-4 w-4" />
                          {t("admin.sendReply")}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="border-t border-krishi-mist bg-krishi-sprout/10 px-4 py-3 text-center text-sm text-krishi-canopy dark:border-krishi-dark-border dark:text-krishi-sprout">
                      {t("admin.ticketResolvedNotice")}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="activity" className="mt-0">
              <Card className="rounded-2xl border-krishi-mist shadow-sm">
                <CardContent className="divide-y divide-krishi-mist p-0 dark:divide-krishi-dark-border">
                  {activity.length === 0 ? (
                    <p className="p-6 text-center text-sm text-krishi-ink/50">
                      {t("admin.ticketNoActivity")}
                    </p>
                  ) : (
                    activity.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-4 px-5 py-4"
                      >
                        <div>
                          <p className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
                            {lang === "bn" ? item.labelBn : item.labelEn}
                          </p>
                          {item.actor && (
                            <p className="mt-0.5 text-xs text-krishi-ink/50">{item.actor}</p>
                          )}
                        </div>
                        <time className="shrink-0 text-xs text-krishi-ink/45">
                          {formatRelativeTime(item.at, lang)}
                        </time>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <aside className="space-y-4">
          <Card className="rounded-2xl border-krishi-mist shadow-sm">
            <CardContent className="p-5">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-krishi-ink/45">
                {t("admin.ticketUserProfile")}
              </p>
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                    {ticket.userName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <Link
                    href={`/admin/users/${ticket.userId}`}
                    className="font-semibold text-krishi-canopy hover:underline dark:text-krishi-sprout"
                  >
                    {ticket.userName}
                  </Link>
                  <Badge variant={PLAN_VARIANT[ticket.userPlan]} className="mt-1">
                    {t(PLAN_LABEL[ticket.userPlan])}
                  </Badge>
                </div>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-krishi-ink/65 dark:text-krishi-dark-text/65">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-krishi-ink/40" />
                  <span className="truncate">{ticket.userEmail}</span>
                </li>
                {district && (
                  <li className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-krishi-ink/40" />
                    {district}
                  </li>
                )}
              </ul>
              <Button asChild variant="outline" size="sm" className="mt-4 w-full gap-2">
                <Link href={`/admin/users/${ticket.userId}`}>
                  <User className="h-4 w-4" />
                  {t("admin.ticketViewUser")}
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-krishi-mist shadow-sm">
            <CardContent className="space-y-3 p-5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-krishi-ink/45">
                {t("admin.ticketDetailsTab")}
              </p>
              <InfoRow label={t("admin.colCreated")} value={formatLogTimestamp(ticket.createdAt, lang)} />
              <InfoRow
                label={t("admin.ticketLastActivity")}
                value={formatLogTimestamp(ticket.updatedAt, lang)}
              />
              <InfoRow
                label={t("admin.ticketAssignedTo")}
                value={ticket.assignee ?? t("admin.ticketNoAssignee")}
              />
              <InfoRow label={t("admin.colPriority")} value={t(PRIORITY_LABEL[ticket.priority])} />
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function MessageBubble({
  msg,
  userName,
  lang,
  t,
}: {
  msg: AdminTicketMessage;
  userName: string;
  lang: "bn" | "en";
  t: ReturnType<typeof useLanguage>["t"];
}) {
  const isAdmin = msg.from === "admin";
  return (
    <div className={cn("flex gap-3", isAdmin ? "flex-row-reverse" : "flex-row")}>
      <div
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
          isAdmin
            ? "bg-krishi-canopy/15 text-krishi-canopy dark:bg-krishi-leaf/20 dark:text-krishi-sprout"
            : "bg-krishi-mist dark:bg-krishi-dark-border"
        )}
      >
        {isAdmin ? <Headphones className="h-4 w-4" /> : <User className="h-4 w-4" />}
      </div>
      <div className={cn("max-w-[85%] space-y-1", isAdmin && "text-right")}>
        <p className="text-[11px] font-medium uppercase tracking-wide text-krishi-ink/40">
          {isAdmin
            ? msg.authorName ?? t("admin.messageFromAdmin")
            : userName}
        </p>
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm",
            isAdmin
              ? "rounded-tr-md bg-krishi-canopy text-white dark:bg-krishi-leaf"
              : "rounded-tl-md border border-krishi-mist bg-white text-krishi-ink dark:border-krishi-dark-border dark:bg-krishi-dark-bg dark:text-krishi-dark-text"
          )}
        >
          {msg.text}
        </div>
        <p className="text-[11px] text-krishi-ink/40">
          {formatLogTimestamp(msg.at, lang)}
        </p>
      </div>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <Card className="rounded-2xl border-krishi-mist shadow-sm">
      <CardContent className="flex items-center gap-3 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-sun/15 text-krishi-soil dark:text-krishi-sun">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">{label}</p>
          <p className="truncate font-mono text-lg font-semibold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-krishi-mist/60 pb-2 last:border-0 last:pb-0 dark:border-krishi-dark-border/60">
      <span className="text-krishi-ink/50 dark:text-krishi-dark-text/50">{label}</span>
      <span className="text-right font-medium text-krishi-ink dark:text-krishi-dark-text">
        {value}
      </span>
    </div>
  );
}
