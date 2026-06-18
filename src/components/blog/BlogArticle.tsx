"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import type { BlogPost } from "@/components/blog/blog-data";
import { blogCategoryMeta } from "@/components/blog/blog-data";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

interface BlogArticleProps {
  post: BlogPost;
}

export function BlogArticle({ post }: BlogArticleProps) {
  const { t, lang } = useLanguage();
  const categoryLabelKey = blogCategoryMeta[post.category].labelKey;

  const authorInitials = post.author.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <>
      <Link
        href="/blog"
        className="mb-8 inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-krishi-leaf transition-colors hover:text-krishi-canopy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:text-krishi-sprout dark:hover:text-krishi-sprout/80"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("blogPage.backToBlog")}
      </Link>

      <header>
        <Badge variant="secondary">{t(categoryLabelKey)}</Badge>
        <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-4xl lg:text-[2.5rem]">
          {post.title}
        </h1>

        <div className="mt-6 flex flex-col gap-4 border-b border-krishi-mist pb-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between dark:border-krishi-dark-border">
          <div className="flex items-center gap-3">
            <Avatar className="h-11 w-11">
              <AvatarImage src={post.author.avatar} alt="" />
              <AvatarFallback>{authorInitials}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {post.author.name}
              </p>
              <p className="text-xs text-krishi-ink/55 dark:text-krishi-dark-text/55">
                {post.author.role}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55">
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
        </div>
      </header>

      <div className="relative my-8 overflow-hidden rounded-2xl border border-krishi-mist dark:border-krishi-dark-border">
        <div className="relative aspect-[16/9] max-h-[420px] w-full">
          <Image
            src={post.featuredImage}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 720px"
            priority
          />
        </div>
      </div>

      <div className="prose-krishi mx-auto max-w-[680px] space-y-6 text-[1.0625rem] leading-[1.8] text-krishi-ink/90 dark:text-krishi-dark-text/90 sm:text-[1.125rem]">
        {post.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </>
  );
}
