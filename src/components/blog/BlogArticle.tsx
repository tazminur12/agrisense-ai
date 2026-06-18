"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import type { BlogPost } from "@/components/blog/blog-data";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import type { TranslationKey } from "@/lib/translations";
import { useLanguage } from "@/hooks/useLanguage";

interface BlogArticleProps {
  post: BlogPost;
  categoryLabelKey: TranslationKey;
}

export function BlogArticle({ post, categoryLabelKey }: BlogArticleProps) {
  const { t, lang } = useLanguage();

  const authorInitials = post.author.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <header className="mb-10">
      <Badge variant="secondary">{t(categoryLabelKey)}</Badge>
      <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-4xl">
        {post.title}
      </h1>

      <div className="mt-6 flex flex-wrap items-center gap-4 border-b border-krishi-mist pb-6 dark:border-krishi-dark-border">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={post.author.avatar} alt="" />
            <AvatarFallback>{authorInitials}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium text-krishi-ink dark:text-krishi-dark-text">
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
          <span className="inline-flex items-center gap-1">
            <Clock className="h-4 w-4" aria-hidden />
            {t("blogPage.readTime").replace(
              "{minutes}",
              formatNumber(post.readTimeMinutes, lang)
            )}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-[680px] space-y-6 pt-8 text-[1.125rem] leading-[1.75] text-krishi-ink/90 dark:text-krishi-dark-text/90">
        {post.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </header>
  );
}
