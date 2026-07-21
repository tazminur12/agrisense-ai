"use client";

import Link from "next/link";
import { ChevronRight, MessageSquare } from "lucide-react";
import type { AdvisoryThread } from "@/components/officer/officer-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatRelativeTime } from "@/lib/format-relative-time";
import { useLanguage } from "@/hooks/useLanguage";

interface OfficerAdvisoryPreviewProps {
  threads: AdvisoryThread[];
}

export function OfficerAdvisoryPreview({ threads }: OfficerAdvisoryPreviewProps) {
  const { t, lang } = useLanguage();

  return (
    <section className="overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="border-b border-krishi-mist/80 px-4 py-4 dark:border-krishi-dark-border sm:px-5">
        <h2 className="text-sm font-bold text-krishi-ink dark:text-krishi-dark-text">
          {t("officer.overviewAdvisoryPreviewTitle")}
        </h2>
        <p className="mt-0.5 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
          {t("officer.overviewAdvisoryPreviewSub")}
        </p>
      </div>
      <div className="p-4 sm:p-5">
        {threads.length === 0 ? (
          <p className="rounded-xl border border-dashed border-krishi-mist px-4 py-8 text-center text-sm text-krishi-ink/50 dark:border-krishi-dark-border dark:text-krishi-dark-text/50">
            {t("officer.overviewAdvisoryEmpty")}
          </p>
        ) : (
          <ul className="space-y-2">
            {threads.map((thread) => (
              <li key={thread.id}>
                <Link
                  href="/officer/advisory"
                  className="group flex items-start gap-3 rounded-xl border border-krishi-mist/80 bg-krishi-rice/25 p-3 transition-all hover:border-krishi-soil/30 hover:shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-bg/25"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-krishi-soil/10 text-krishi-soil dark:bg-krishi-sun/15 dark:text-krishi-sun">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {thread.priority === "urgent" ? (
                        <Badge variant="danger" className="text-[10px]">
                          {t("officer.filterUrgent")}
                        </Badge>
                      ) : null}
                      <span className="text-[11px] text-krishi-ink/45 dark:text-krishi-dark-text/45">
                        {lang === "bn" ? thread.farmerNameBn : thread.farmerNameEn}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-krishi-ink dark:text-krishi-dark-text">
                      {lang === "bn" ? thread.subjectBn : thread.subjectEn}
                    </p>
                    <p className="mt-1 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                      {formatRelativeTime(new Date(thread.createdAt), lang)}
                    </p>
                  </div>
                  <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-krishi-ink/30 group-hover:translate-x-0.5 dark:text-krishi-dark-text/30" />
                </Link>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm" className="h-10" asChild>
            <Link href="/officer/advisory">{t("officer.overviewViewAllAdvisory")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
