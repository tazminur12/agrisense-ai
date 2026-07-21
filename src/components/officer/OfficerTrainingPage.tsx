"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { GraduationCap, Plus, Search } from "lucide-react";
import {
  loadTrainingSessions,
  mockOfficerProfile,
  type TrainingSession,
  type TrainingSessionType,
} from "@/components/officer/officer-data";
import { OfficerPageHeader, OfficerStatCard } from "@/components/officer/OfficerShared";
import { TrainingSessionDetailPanel } from "@/components/officer/TrainingSessionDetailPanel";
import { TrainingSessionListCard } from "@/components/officer/TrainingSessionListCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatNumber } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";

type TrainingFilter = "all" | "upcoming" | "past" | TrainingSessionType;

export function OfficerTrainingPage() {
  const { t, lang } = useLanguage();
  const [sessions, setSessions] = useState<TrainingSession[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<TrainingFilter>("all");
  const [search, setSearch] = useState("");
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  useEffect(() => {
    const loaded = loadTrainingSessions();
    setSessions(loaded);
    const firstUpcoming = loaded.find((s) => !s.past) ?? loaded[0];
    setSelectedId(firstUpcoming?.id ?? null);
  }, []);

  const regionName = lang === "bn" ? mockOfficerProfile.regionBn : mockOfficerProfile.regionEn;

  const stats = useMemo(() => {
    const upcoming = sessions.filter((s) => !s.past).length;
    const past = sessions.filter((s) => s.past).length;
    const invited = sessions.reduce((sum, s) => sum + s.invitedCount, 0);
    const workshops = sessions.filter((s) => s.sessionType === "workshop").length;
    return { total: sessions.length, upcoming, past, invited, workshops };
  }, [sessions]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return sessions
      .filter((session) => {
        if (filter === "upcoming" && session.past) return false;
        if (filter === "past" && !session.past) return false;
        if (
          filter !== "all" &&
          filter !== "upcoming" &&
          filter !== "past" &&
          session.sessionType !== filter
        ) {
          return false;
        }
        if (!q) return true;
        const title = lang === "bn" ? session.titleBn : session.titleEn;
        const location = lang === "bn" ? session.locationBn : session.locationEn;
        const desc = lang === "bn" ? session.descriptionBn : session.descriptionEn;
        return (
          title.toLowerCase().includes(q) ||
          location.toLowerCase().includes(q) ||
          desc.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (a.past !== b.past) return a.past ? 1 : -1;
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      });
  }, [sessions, filter, search, lang]);

  const selected = sessions.find((s) => s.id === selectedId) ?? null;

  function selectSession(id: string) {
    setSelectedId(id);
    setMobileDetailOpen(true);
  }

  return (
    <div className="space-y-6">
      <OfficerPageHeader
        title={t("officer.navTraining")}
        description={t("officer.trainingDescExtended").replace("{region}", regionName)}
        action={
          <Button className="h-11 gap-2 bg-krishi-soil shadow-md hover:bg-krishi-soil/90" asChild>
            <Link href="/officer/training/create">
              <Plus className="h-4 w-4" />
              {t("officer.addSession")}
            </Link>
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <OfficerStatCard
          label={t("officer.trainingStatTotal")}
          value={formatNumber(stats.total, lang)}
        />
        <OfficerStatCard
          label={t("officer.trainingStatUpcoming")}
          value={formatNumber(stats.upcoming, lang)}
        />
        <OfficerStatCard
          label={t("officer.trainingStatCompleted")}
          value={formatNumber(stats.past, lang)}
        />
        <OfficerStatCard
          label={t("officer.trainingStatInvited")}
          value={formatNumber(stats.invited, lang)}
          sub={t("officer.invited")}
        />
      </div>

      <div className="rounded-2xl border border-krishi-mist/80 bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <Tabs value={filter} onValueChange={(v) => setFilter(v as TrainingFilter)}>
            <TabsList className="grid h-auto w-full grid-cols-2 sm:flex sm:w-auto sm:flex-wrap">
              <TabsTrigger value="all" className="min-h-10 px-3">
                {t("officer.trainingFilterAll")}
              </TabsTrigger>
              <TabsTrigger value="upcoming" className="min-h-10 px-3">
                {t("officer.upcomingSessions")}
              </TabsTrigger>
              <TabsTrigger value="past" className="min-h-10 px-3">
                {t("officer.pastSessions")}
              </TabsTrigger>
              <TabsTrigger value="workshop" className="min-h-10 px-3">
                {t("officer.trainingTypeWorkshop")}
              </TabsTrigger>
              <TabsTrigger value="field_visit" className="min-h-10 px-3">
                {t("officer.trainingTypeFieldVisit")}
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("officer.trainingSearchPlaceholder")}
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
              <GraduationCap className="h-10 w-10 text-krishi-soil/40 dark:text-krishi-sun/40" />
              <p className="mt-4 text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {t("officer.trainingListEmpty")}
              </p>
              <Button className="mt-4 h-11 bg-krishi-soil" asChild>
                <Link href="/officer/training/create">{t("officer.addSession")}</Link>
              </Button>
            </div>
          ) : (
            filtered.map((session) => (
              <TrainingSessionListCard
                key={session.id}
                session={session}
                selected={session.id === selectedId}
                onSelect={() => selectSession(session.id)}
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
            <TrainingSessionDetailPanel
              session={selected}
              onBack={() => setMobileDetailOpen(false)}
            />
          ) : (
            <div className="flex min-h-[480px] items-center justify-center rounded-2xl border border-dashed border-krishi-mist bg-krishi-rice/20 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/20">
              <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {t("officer.trainingSelectHint")}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
