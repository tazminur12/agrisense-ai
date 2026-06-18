"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogPost } from "@/components/blog/blog-data";
import { blogCategoryMeta } from "@/components/blog/blog-data";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

interface BlogPostCardProps {
  post: BlogPost;
  featured?: boolean;
}

export function BlogPostCard({ post, featured = false }: BlogPostCardProps) {
  const { t, lang } = useLanguage();
  const categoryLabelKey = blogCategoryMeta[post.category].labelKey;

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        featured && "sm:col-span-2 lg:col-span-1"
      )}
    >
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-[16/10] overflow-hidden"
      >
        <Image
          src={post.featuredImage}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-krishi-canopy/30 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <Badge variant="secondary" className="w-fit">
          {t(categoryLabelKey)}
        </Badge>

        <h2
          className={cn(
            "mt-3 font-bold leading-snug text-krishi-ink dark:text-krishi-dark-text",
            featured ? "text-xl sm:text-2xl" : "text-lg"
          )}
        >
          <Link
            href={`/blog/${post.slug}`}
            className="hover:text-krishi-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-sm dark:hover:text-krishi-sprout"
          >
            {post.title}
          </Link>
        </h2>

        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65 sm:text-[15px]">
          {post.excerpt}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-krishi-mist/80 pt-4 dark:border-krishi-dark-border">
          <div className="flex flex-wrap items-center gap-2 text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55 sm:text-sm">
            <time dateTime={post.publishedAt}>
              {formatDisplayDate(new Date(post.publishedAt), lang)}
            </time>
            <span aria-hidden>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {t("blogPage.readTime").replace(
                "{minutes}",
                formatNumber(post.readTimeMinutes, lang)
              )}
            </span>
          </div>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-krishi-mist text-krishi-leaf transition-colors hover:border-krishi-leaf hover:bg-krishi-leaf/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:border-krishi-dark-border dark:text-krishi-sprout dark:hover:border-krishi-sprout dark:hover:bg-krishi-sprout/10"
            aria-label={t("blogPage.readArticle")}
          >
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
