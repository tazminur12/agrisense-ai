"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogPost } from "@/components/blog/blog-data";
import { blogCategoryMeta } from "@/components/blog/blog-data";
import { Badge } from "@/components/ui/badge";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

export function RelatedPostsTitle() {
  const { t } = useLanguage();
  return (
    <LandingSectionHeader
      badge={t("blogPage.relatedBadge")}
      title={t("blogPage.relatedTitle")}
      align="left"
      className="max-w-none"
    />
  );
}

export function RelatedPostCard({ post }: { post: BlogPost }) {
  const { t, lang } = useLanguage();
  const categoryLabelKey = blogCategoryMeta[post.category].labelKey;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden">
        <Image
          src={post.featuredImage}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          sizes="33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Badge variant="secondary" className="w-fit text-xs">
          {t(categoryLabelKey)}
        </Badge>
        <h3 className="mt-2 line-clamp-2 flex-1 text-sm font-bold leading-snug sm:text-base">
          <Link
            href={`/blog/${post.slug}`}
            className="text-krishi-ink hover:text-krishi-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-sm dark:text-krishi-dark-text dark:hover:text-krishi-sprout"
          >
            {post.title}
          </Link>
        </h3>
        <div className="mt-3 flex items-center justify-between gap-2 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
          <time dateTime={post.publishedAt}>
            {formatDisplayDate(new Date(post.publishedAt), lang)}
          </time>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            {formatNumber(post.readTimeMinutes, lang)}
            {t("blogPage.minShort")}
          </span>
        </div>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-krishi-leaf hover:text-krishi-canopy dark:text-krishi-sprout"
        >
          {t("blogPage.readArticle")}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
