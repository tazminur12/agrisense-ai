"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { formatNumber } from "@/lib/format-date";

interface BlogPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function BlogPagination({ page, totalPages, onPageChange }: BlogPaginationProps) {
  const { t, lang } = useLanguage();

  if (totalPages <= 1) return null;

  return (
    <nav
      className="mt-14 flex items-center justify-center gap-4"
      aria-label={t("blogPage.paginationLabel")}
    >
      <Button
        variant="outline"
        size="icon"
        className="h-11 w-11 min-h-11 border-krishi-mist dark:border-krishi-dark-border"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        aria-label={t("blogPage.prevPage")}
      >
        <ChevronLeft className="h-4 w-4" aria-hidden />
      </Button>

      <p className="font-data text-sm font-medium text-krishi-ink/55 dark:text-krishi-dark-text/55">
        {t("blogPage.pageOf")
          .replace("{page}", formatNumber(page, lang))
          .replace("{total}", formatNumber(totalPages, lang))}
      </p>

      <Button
        variant="outline"
        size="icon"
        className="h-11 w-11 min-h-11 border-krishi-mist dark:border-krishi-dark-border"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        aria-label={t("blogPage.nextPage")}
      >
        <ChevronRight className="h-4 w-4" aria-hidden />
      </Button>
    </nav>
  );
}
