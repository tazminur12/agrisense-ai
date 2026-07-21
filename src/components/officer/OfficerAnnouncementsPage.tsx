"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Megaphone, Plus, Search } from "lucide-react";
import { AnnouncementDetailPanel } from "@/components/officer/AnnouncementDetailPanel";
import { AnnouncementListCard } from "@/components/officer/AnnouncementListCard";
import {
  loadOfficerAnnouncements,
  mockOfficerProfile,
  type OfficerAnnouncement,
} from "@/components/officer/officer-data";
import { OfficerPageHeader, OfficerStatCard } from "@/components/officer/OfficerShared";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

type AnnouncementFilter = "all" | "sent" | "scheduled" | "urgent";

export function OfficerAnnouncementsPage() {
  const { t, lang } = useLanguage();
  const [announcements, setAnnouncements] = useState<OfficerAnnouncement[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<AnnouncementFilter>("all");
  const [search, setSearch] = useState("");
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  useEffect(() => {
    const loaded = loadOfficerAnnouncements();
    setAnnouncements(loaded);
    setSelectedId(loaded[0]?.id ?? null);
  }, []);

  const regionName = lang === "bn" ? mockOfficerProfile.regionBn : mockOfficerProfile.regionEn;

  const stats = useMemo(() => {
    const sent = announcements.filter((a) => !a.scheduled).length;
    const scheduled = announcements.filter((a) => a.scheduled).length;
    const urgent = announcements.filter((a) => a.priority === "urgent").length;
    const totalReach = announcements.reduce((sum, a) => sum + a.reachCount, 0);
    return { total: announcements.length, sent, scheduled, urgent, totalReach };
  }, [announcements]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return announcements.filter((ann) => {
      if (filter === "sent" && ann.scheduled) return false;
      if (filter === "scheduled" && !ann.scheduled) return false;
      if (filter === "urgent" && ann.priority !== "urgent") return false;
      if (!q) return true;
      const title = lang === "bn" ? ann.titleBn : ann.titleEn;
      const body = lang === "bn" ? ann.bodyBn : ann.bodyEn;
      return title.toLowerCase().includes(q) || body.toLowerCase().includes(q);
    });
  }, [announcements, filter, search, lang]);

  const selected = announcements.find((a) => a.id === selectedId) ?? null;

  function selectAnnouncement(id: string) {
    setSelectedId(id);
    setMobileDetailOpen(true);
  }

  return (
    <div className="space-y-6">
      <OfficerPageHeader
        title={t("officer.navAnnouncements")}
        description={t("officer.announcementsDescExtended").replace("{region}", regionName)}
        action={
          <Button className="h-11 gap-2 bg-krishi-soil shadow-md hover:bg-krishi-soil/90" asChild>
            <Link href="/officer/announcements/create">
              <Plus className="h-4 w-4" />
              {t("officer.createAnnouncement")}
            </Link>
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <OfficerStatCard
          label={t("officer.announcementsStatTotal")}
          value={formatNumber(stats.total, lang)}
        />
        <OfficerStatCard
          label={t("officer.announcementsStatSent")}
          value={formatNumber(stats.sent, lang)}
        />
        <OfficerStatCard
          label={t("officer.announcementsStatScheduled")}
          value={formatNumber(stats.scheduled, lang)}
        />
        <OfficerStatCard
          label={t("officer.announcementsStatReach")}
          value={formatNumber(stats.totalReach, lang)}
          sub={t("officer.farmersReached")}
        />
      </div>

      <div className="rounded-2xl border border-krishi-mist/80 bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <Tabs value={filter} onValueChange={(v) => setFilter(v as AnnouncementFilter)}>
            <TabsList className="grid h-auto w-full grid-cols-2 sm:flex sm:w-auto">
              <TabsTrigger value="all" className="min-h-10 px-4">
                {t("officer.announcementsFilterAll")}
              </TabsTrigger>
              <TabsTrigger value="sent" className="min-h-10 px-4">
                {t("officer.announcementsStatusSent")}
              </TabsTrigger>
              <TabsTrigger value="scheduled" className="min-h-10 px-4">
                {t("officer.scheduled")}
              </TabsTrigger>
              <TabsTrigger value="urgent" className="min-h-10 px-4">
                {t("officer.filterUrgent")}
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("officer.announcementsSearchPlaceholder")}
              className="h-11 rounded-xl border-krishi-mist bg-krishi-rice/40 pl-10 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-5">
        <div
          className={cn(
            "space-y-3 lg:col-span-2",
            mobileDetailOpen && selected ? "hidden lg:block" : "block"
          )}
        >
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-krishi-mist bg-krishi-rice/30 px-6 py-16 text-center dark:border-krishi-dark-border dark:bg-krishi-dark-bg/30">
              <Megaphone className="h-10 w-10 text-krishi-soil/40 dark:text-krishi-sun/40" />
              <p className="mt-4 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {t("officer.announcementsListEmpty")}
              </p>
              <Button className="mt-4 h-11 bg-krishi-soil" asChild>
                <Link href="/officer/announcements/create">{t("officer.createAnnouncement")}</Link>
              </Button>
            </div>
          ) : (
            filtered.map((ann) => (
              <AnnouncementListCard
                key={ann.id}
                item={ann}
                selected={ann.id === selectedId}
                onSelect={() => selectAnnouncement(ann.id)}
              />
            ))
          )}
        </div>

        <div
          className={cn(
            "lg:col-span-3",
            mobileDetailOpen && selected ? "block" : "hidden lg:block"
          )}
        >
          {selected ? (
            <AnnouncementDetailPanel
              announcement={selected}
              onBack={() => setMobileDetailOpen(false)}
            />
          ) : (
            <div className="flex min-h-[480px] items-center justify-center rounded-2xl border border-dashed border-krishi-mist bg-krishi-rice/20 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/20">
              <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {t("officer.announcementsSelectHint")}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
