"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock } from "lucide-react";
import {
  BLOG_POSTS_PER_PAGE,
  blogCategoryOrder,
  blogPosts,
  type BlogCategory,
  type BlogPost,
} from "@/components/blog/blog-data";
import { BlogPagination } from "@/components/blog/BlogPagination";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDisplayDate, formatNumber } from "@/lib/format-date";
import type { TranslationKey } from "@/lib/translations";
import { useLanguage } from "@/hooks/useLanguage";

const ALL_CATEGORY = "all" as const;
type FilterCategory = typeof ALL_CATEGORY | BlogCategory;

const categoryLabelKeys: Record<BlogCategory, TranslationKey> = {
  "farming-tips": "blogPage.categoryFarmingTips",
  technology: "blogPage.categoryTechnology",
  "success-stories": "blogPage.categorySuccessStories",
};

export function BlogListingPage() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<FilterCategory>(ALL_CATEGORY);
  const [page, setPage] = useState(1);

  const filteredPosts =
    activeCategory === ALL_CATEGORY
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / BLOG_POSTS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * BLOG_POSTS_PER_PAGE,
    currentPage * BLOG_POSTS_PER_PAGE
  );

  function handleCategoryChange(value: string) {
    setActiveCategory(value as FilterCategory);
    setPage(1);
  }

  return (
    <main className="flex flex-1 flex-col">
      <section className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-krishi-sun/12 via-krishi-rice to-krishi-rice dark:from-krishi-canopy/20 dark:via-krishi-dark-bg dark:to-krishi-dark-bg"
        />
        <div className="relative mx-auto max-w-6xl">
          <ScrollReveal className="mx-auto mb-10 max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-krishi-canopy dark:text-krishi-dark-text sm:text-5xl">
              {t("blogPage.heroTitle")}
            </h1>
            <p className="mt-4 text-lg text-krishi-ink/70 dark:text-krishi-dark-text/70">
              {t("blogPage.heroSubtitle")}
            </p>
          </ScrollReveal>

          <Tabs value={activeCategory} onValueChange={handleCategoryChange}>
            <TabsList className="mx-auto max-w-3xl">
              <TabsTrigger value={ALL_CATEGORY}>{t("blogPage.filterAll")}</TabsTrigger>
              {blogCategoryOrder.map((category) => (
                <TabsTrigger key={category} value={category}>
                  {t(categoryLabelKeys[category])}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value={activeCategory}>
              {paginatedPosts.length === 0 ? (
                <p className="py-16 text-center text-krishi-ink/60 dark:text-krishi-dark-text/60">
                  {t("blogPage.empty")}
                </p>
              ) : (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {paginatedPosts.map((post, i) => (
                    <ScrollReveal key={post.slug} delay={i * 50}>
                      <BlogPostCard post={post} categoryLabelKey={categoryLabelKeys[post.category]} />
                    </ScrollReveal>
                  ))}
                </div>
              )}

              <BlogPagination
                page={currentPage}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </main>
  );
}

function BlogPostCard({
  post,
  categoryLabelKey,
}: {
  post: BlogPost;
  categoryLabelKey: TranslationKey;
}) {
  const { t, lang } = useLanguage();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-krishi-mist bg-white transition-shadow hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden">
        <Image
          src={post.featuredImage}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <Badge variant="secondary" className="w-fit">
          {t(categoryLabelKey)}
        </Badge>
        <h2 className="mt-3 text-lg font-semibold leading-snug text-krishi-ink dark:text-krishi-dark-text">
          <Link
            href={`/blog/${post.slug}`}
            className="hover:text-krishi-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf rounded-sm"
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
          {post.excerpt}
        </p>
        <div className="mt-4 flex items-center gap-3 text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
          <time dateTime={post.publishedAt}>{formatDisplayDate(new Date(post.publishedAt), lang)}</time>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            {t("blogPage.readTime").replace(
              "{minutes}",
              formatNumber(post.readTimeMinutes, lang)
            )}
          </span>
        </div>
      </div>
    </article>
  );
}
