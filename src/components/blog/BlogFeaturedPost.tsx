"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogPost } from "@/components/blog/blog-data";
import { blogCategoryMeta } from "@/components/blog/blog-data";
import { Button } from "@/components/ui/button";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface BlogFeaturedPostProps {
  post: BlogPost;
}

export function BlogFeaturedPost({ post }: BlogFeaturedPostProps) {
  const { t, lang } = useLanguage();
  const categoryLabelKey = blogCategoryMeta[post.category].labelKey;

  return (
    <article className="group relative -mt-6 overflow-hidden rounded-2xl border border-krishi-mist/70 bg-white shadow-[0_24px_60px_-36px_rgba(27,77,62,0.45)] dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:-mt-8">
      <div className="grid lg:grid-cols-2">
        <Link
          href={`/blog/${post.slug}`}
          className="relative block aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[340px]"
        >
          <Image
            src={post.featuredImage}
            alt=""
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(14,26,20,0.45)_100%)] lg:bg-[linear-gradient(90deg,transparent_50%,rgba(14,26,20,0.15)_100%)]"
          />
        </Link>

        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-krishi-sun">
              {t("blogPage.featuredBadge")}
            </span>
            <span className="text-krishi-ink/25 dark:text-krishi-dark-text/25">·</span>
            <span className="text-sm font-medium text-krishi-leaf dark:text-krishi-sprout">
              {t(categoryLabelKey)}
            </span>
          </div>

          <h2
            className={cn(
              "mt-4 text-2xl font-bold leading-snug tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-3xl",
              lang === "bn" ? "font-display-bn" : "font-display-en"
            )}
          >
            <Link
              href={`/blog/${post.slug}`}
              className="rounded-sm hover:text-krishi-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:hover:text-krishi-sprout"
            >
              {post.title}
            </Link>
          </h2>

          <p className="mt-3 line-clamp-3 text-base leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
            {post.excerpt}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">
            <time dateTime={post.publishedAt}>
              {formatDisplayDate(new Date(post.publishedAt), lang)}
            </time>
            <span aria-hidden>·</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden />
              {t("blogPage.readTime").replace(
                "{minutes}",
                formatNumber(post.readTimeMinutes, lang)
              )}
            </span>
          </div>

          <Button
            asChild
            className="mt-7 h-11 min-h-11 w-full gap-2 bg-krishi-canopy hover:bg-krishi-leaf sm:w-auto"
          >
            <Link href={`/blog/${post.slug}`}>
              {t("blogPage.readArticle")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
