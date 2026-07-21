"use client";

import Link from "next/link";
import { ChevronRight, FileText } from "lucide-react";
import type { AdminBlogPost } from "@/components/admin/admin-data";
import { BLOG_STATUS_LABEL, BLOG_STATUS_VARIANT } from "@/components/admin/admin-blog-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

export function AdminBlogListCard({ post }: { post: AdminBlogPost }) {
  const { lang, t } = useLanguage();
  const title = lang === "bn" ? post.titleBn : post.titleEn;
  const excerpt = lang === "bn" ? post.excerptBn : post.excerptEn;

  return (
    <article className="overflow-hidden rounded-2xl border border-krishi-mist bg-white shadow-sm transition-all hover:border-krishi-leaf/40 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="border-b border-krishi-mist/80 bg-krishi-rice/40 px-4 py-3 dark:border-krishi-dark-border">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-krishi-leaf" />
            <Badge variant={BLOG_STATUS_VARIANT[post.status]}>{t(BLOG_STATUS_LABEL[post.status])}</Badge>
          </div>
          <span className="text-xs text-krishi-ink/45">
            {formatNumber(post.readMinutes, lang)} {t("admin.contentReadMin")}
          </span>
        </div>
      </div>
      <div className="p-4">
        <Link href={`/admin/blog/${post.id}`} className="line-clamp-2 text-lg font-semibold hover:text-krishi-canopy dark:hover:text-krishi-sprout">
          {title}
        </Link>
        <p className="mt-2 line-clamp-2 text-sm text-krishi-ink/65">{excerpt}</p>
        <div className="mt-4 flex items-center justify-between border-t border-krishi-mist/80 pt-3 dark:border-krishi-dark-border">
          <span className="text-xs text-krishi-ink/45">{formatShortDate(post.date, lang)}</span>
          <Button asChild variant="ghost" size="sm" className="h-8 gap-1 px-2">
            <Link href={`/admin/blog/${post.id}`}>
              {t("admin.viewDetails")}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
