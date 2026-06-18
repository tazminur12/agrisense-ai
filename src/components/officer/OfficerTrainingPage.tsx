"use client";

import { useMemo, useState } from "react";
import { Calendar, MapPin, Plus, Users } from "lucide-react";
import { toast } from "sonner";
import { trainingSessions } from "@/components/officer/officer-data";
import { OfficerPageHeader } from "@/components/officer/OfficerShared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

export function OfficerTrainingPage() {
  const { t, lang } = useLanguage();
  const [sessions, setSessions] = useState(trainingSessions);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  const upcoming = useMemo(
    () => sessions.filter((s) => !s.past).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    [sessions]
  );
  const past = useMemo(
    () => sessions.filter((s) => s.past).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [sessions]
  );

  function handleAdd() {
    if (!title.trim() || !date) return;
    setSessions((prev) => [
      {
        id: `tr-${Date.now()}`,
        titleBn: title,
        titleEn: title,
        date: new Date(date).toISOString(),
        locationBn: location,
        locationEn: location,
        descriptionBn: description,
        descriptionEn: description,
        invitedCount: 0,
        past: false,
      },
      ...prev,
    ]);
    setOpen(false);
    setTitle("");
    setDate("");
    setLocation("");
    setDescription("");
    toast.success(t("officer.sessionAdded"));
  }

  return (
    <div className="space-y-6">
      <OfficerPageHeader
        title={t("officer.navTraining")}
        description={t("officer.trainingDesc")}
        action={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-krishi-soil hover:bg-krishi-soil/90">
                <Plus className="h-4 w-4" />
                {t("officer.addSession")}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("officer.addSession")}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="space-y-2">
                  <Label>{t("officer.sessionTitle")}</Label>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>{t("officer.sessionDate")}</Label>
                  <Input type="datetime-local" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>{t("officer.sessionLocation")}</Label>
                  <Input value={location} onChange={(e) => setLocation(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>{t("officer.sessionDesc")}</Label>
                  <Textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
                <Button className="w-full bg-krishi-soil" onClick={handleAdd}>
                  {t("common.save")}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-krishi-soil dark:text-krishi-sun">
          {t("officer.upcomingSessions")}
        </h2>
        <div className="space-y-3">
          {upcoming.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-krishi-ink/50">
          {t("officer.pastSessions")}
        </h2>
        <div className="space-y-3">
          {past.map((session) => (
            <SessionCard key={session.id} session={session} past />
          ))}
        </div>
      </section>
    </div>
  );
}

function SessionCard({
  session,
  past,
}: {
  session: (typeof trainingSessions)[number];
  past?: boolean;
}) {
  const { t, lang } = useLanguage();

  return (
    <article className="rounded-xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-semibold">
          {lang === "bn" ? session.titleBn : session.titleEn}
        </h3>
        {past && <Badge variant="secondary">{t("officer.completed")}</Badge>}
      </div>
      <p className="mt-2 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
        {lang === "bn" ? session.descriptionBn : session.descriptionEn}
      </p>
      <div className="mt-3 flex flex-wrap gap-4 text-xs text-krishi-ink/55">
        <span className="inline-flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" />
          {formatDisplayDate(new Date(session.date), lang)}
        </span>
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5" />
          {lang === "bn" ? session.locationBn : session.locationEn}
        </span>
        <span className="inline-flex items-center gap-1">
          <Users className="h-3.5 w-3.5" />
          {formatNumber(session.invitedCount, lang)} {t("officer.invited")}
        </span>
      </div>
      {past && session.attendanceNotesBn && (
        <p className="mt-2 text-xs text-krishi-ink/50">
          {lang === "bn" ? session.attendanceNotesBn : session.attendanceNotesEn}
        </p>
      )}
    </article>
  );
}
