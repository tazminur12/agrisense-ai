"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogPost } from "@/components/blog/blog-data";
import { blogCategoryMeta } from "@/components/blog/blog-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

interface BlogFeaturedPostProps {
  post: BlogPost;
}

export function BlogFeaturedPost({ post }: BlogFeaturedPostProps) {
  const { t, lang } = useLanguage();
  const categoryLabelKey = blogCategoryMeta[post.category].labelKey;

  return (
    <article className="group overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-md transition-all hover:shadow-xl dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <div className="grid lg:grid-cols-2">
        <Link
          href={`/blog/${post.slug}`}
          className="relative block aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[320px]"
        >
          <Image
            src={post.featuredImage}
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-t from-krishi-canopy/40 via-transparent to-transparent lg:bg-linear-to-r lg:from-transparent lg:via-transparent lg:to-krishi-canopy/10"
          />
        </Link>

        <div className="flex flex-col justify-center p-6 sm:p-8">
          <Badge className="w-fit bg-krishi-sun/15 text-krishi-soil hover:bg-krishi-sun/20 dark:text-krishi-sun">
            {t("blogPage.featuredBadge")}
          </Badge>
          <Badge variant="secondary" className="mt-3 w-fit">
            {t(categoryLabelKey)}
          </Badge>
          <h2 className="mt-4 text-2xl font-bold leading-snug text-krishi-ink dark:text-krishi-dark-text sm:text-3xl">
            <Link
              href={`/blog/${post.slug}`}
              className="hover:text-krishi-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 rounded-sm dark:hover:text-krishi-sprout"
            >
              {post.title}
            </Link>
          </h2>
          <p className="mt-3 line-clamp-3 text-base leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {post.excerpt}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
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
          <Button asChild className="mt-6 h-11 w-full gap-2 bg-krishi-canopy sm:w-auto">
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
