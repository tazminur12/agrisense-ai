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
      className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
      aria-label={t("blogPage.paginationLabel")}
    >
      <Button
        variant="outline"
        className="h-11 gap-2"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        aria-label={t("blogPage.prevPage")}
      >
        <ChevronLeft className="h-4 w-4" aria-hidden />
        {t("blogPage.prev")}
      </Button>

      <p className="font-data text-sm font-medium text-krishi-ink/65 dark:text-krishi-dark-text/65">
        {t("blogPage.pageOf")
          .replace("{page}", formatNumber(page, lang))
          .replace("{total}", formatNumber(totalPages, lang))}
      </p>

      <Button
        variant="outline"
        className="h-11 gap-2"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        aria-label={t("blogPage.nextPage")}
      >
        {t("blogPage.next")}
        <ChevronRight className="h-4 w-4" aria-hidden />
      </Button>
    </nav>
  );
}
