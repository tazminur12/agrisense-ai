"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { officerAnnouncements } from "@/components/officer/officer-data";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

export function OfficerAnnouncementsPage() {
  const { t, lang } = useLanguage();
  const [announcements, setAnnouncements] = useState(officerAnnouncements);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [audience, setAudience] = useState("all");

  function handleCreate() {
    if (!title.trim() || !body.trim()) return;
    const newAnn = {
      id: `ann-${Date.now()}`,
      titleBn: title,
      titleEn: title,
      bodyBn: body,
      bodyEn: body,
      audienceBn: audience === "all" ? "সমগ্র এলাকা" : audience,
      audienceEn: audience === "all" ? "Entire region" : audience,
      sentAt: new Date().toISOString(),
      reachCount: 0,
      scheduled: false,
    };
    setAnnouncements((prev) => [newAnn, ...prev]);
    setOpen(false);
    setTitle("");
    setBody("");
    toast.success(t("officer.announcementSent"));
  }

  return (
    <div className="space-y-4">
      <OfficerPageHeader
        title={t("officer.navAnnouncements")}
        description={t("officer.announcementsDesc")}
        action={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-krishi-soil hover:bg-krishi-soil/90">
                <Plus className="h-4 w-4" />
                {t("officer.createAnnouncement")}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("officer.createAnnouncement")}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="space-y-2">
                  <Label>{t("officer.annTitle")}</Label>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>{t("officer.annBody")}</Label>
                  <Textarea rows={4} value={body} onChange={(e) => setBody(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>{t("officer.annAudience")}</Label>
                  <Select value={audience} onValueChange={setAudience}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t("officer.audienceAll")}</SelectItem>
                      <SelectItem value="barkhada">{t("officer.audienceVillage")}</SelectItem>
                      <SelectItem value="rice">{t("officer.audienceCrop")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full bg-krishi-soil" onClick={handleCreate}>
                  {t("officer.sendAnnouncement")}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="space-y-3">
        {announcements.map((ann) => (
          <article
            key={ann.id}
            className="rounded-xl border border-krishi-mist bg-white p-5 dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h2 className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {lang === "bn" ? ann.titleBn : ann.titleEn}
              </h2>
              {ann.scheduled && <Badge variant="warning">{t("officer.scheduled")}</Badge>}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-krishi-ink/75 dark:text-krishi-dark-text/75">
              {lang === "bn" ? ann.bodyBn : ann.bodyEn}
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
              <span>
                {t("officer.annAudience")}: {lang === "bn" ? ann.audienceBn : ann.audienceEn}
              </span>
              <span>{formatDisplayDate(new Date(ann.sentAt), lang)}</span>
              <span>
                {t("officer.reach")}: {formatNumber(ann.reachCount, lang)} {t("officer.farmersReached")}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
