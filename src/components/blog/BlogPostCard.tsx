"use client";

import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogPost } from "@/components/blog/blog-data";
import { blogCategoryMeta } from "@/components/blog/blog-data";
import { SmartImage } from "@/components/shared/SmartImage";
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
    <article className="group flex h-full flex-col">
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-[16/10] overflow-hidden rounded-2xl"
      >
        <SmartImage
          src={post.featuredImage}
          kind="hero"
          widthHint={900}
          alt=""
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(14,26,20,0.4)_100%)]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-krishi-canopy backdrop-blur-sm dark:bg-krishi-dark-surface/95 dark:text-krishi-sprout">
          {t(categoryLabelKey)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <h2
          className={cn(
            "font-semibold leading-snug tracking-tight text-krishi-ink dark:text-krishi-dark-text",
            featured ? "text-xl sm:text-2xl" : "text-lg",
            lang === "bn" ? "font-display-bn" : undefined
          )}
        >
          <Link
            href={`/blog/${post.slug}`}
            className="rounded-sm hover:text-krishi-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:hover:text-krishi-sprout"
          >
            {post.title}
          </Link>
        </h2>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-krishi-ink/60 dark:text-krishi-dark-text/60">
          {post.excerpt}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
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
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-krishi-leaf transition-colors hover:bg-krishi-leaf/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:text-krishi-sprout dark:hover:bg-krishi-sprout/10"
            aria-label={t("blogPage.readArticle")}
          >
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
