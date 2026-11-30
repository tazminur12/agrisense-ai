"use client";

import { useState } from "react";
import {
  BLOG_POSTS_PER_PAGE,
  blogPosts,
} from "@/components/blog/blog-data";
import {
  BlogCategoryBar,
  type BlogFilterCategory,
} from "@/components/blog/BlogCategoryBar";
import { BlogFeaturedPost } from "@/components/blog/BlogFeaturedPost";
import { BlogHero } from "@/components/blog/BlogHero";
import { BlogPagination } from "@/components/blog/BlogPagination";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import { BlogEmptyIllustration } from "@/components/illustrations/BlogEmptyIllustration";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { LandingSectionHeader } from "@/components/landing/LandingSectionHeader";
import { useLanguage } from "@/hooks/useLanguage";

export function BlogListingPage() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<BlogFilterCategory>("all");
  const [page, setPage] = useState(1);

  const filteredPosts =
    activeCategory === "all"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  const showFeatured =
    activeCategory === "all" && page === 1 && filteredPosts.length > 0;
  const featuredPost = showFeatured ? filteredPosts[0] : null;
  const gridPosts = showFeatured ? filteredPosts.slice(1) : filteredPosts;

  const totalPages = Math.max(1, Math.ceil(gridPosts.length / BLOG_POSTS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginatedPosts = gridPosts.slice(
    (currentPage - 1) * BLOG_POSTS_PER_PAGE,
    currentPage * BLOG_POSTS_PER_PAGE
  );

  function handleCategoryChange(value: BlogFilterCategory) {
    setActiveCategory(value);
    setPage(1);
  }

  return (
    <main className="flex flex-1 flex-col overflow-x-hidden pb-16 sm:pb-24">
      <BlogHero />

      <section className="relative z-10 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          {featuredPost ? (
            <ScrollReveal className="mb-12 sm:mb-16">
              <BlogFeaturedPost post={featuredPost} />
            </ScrollReveal>
          ) : (
            <div className="mb-8 sm:mb-10" />
          )}

          <ScrollReveal className="mb-8 sm:mb-10">
            <LandingSectionHeader
              badge={t("blogPage.listBadge")}
              title={t("blogPage.listTitle")}
              subtitle={t("blogPage.listSubtitle")}
            />
          </ScrollReveal>

          <ScrollReveal className="mb-8 sm:mb-10">
            <BlogCategoryBar
              activeCategory={activeCategory}
              onChange={handleCategoryChange}
            />
          </ScrollReveal>

          {paginatedPosts.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-16 text-center">
              <BlogEmptyIllustration className="h-24 w-24 text-krishi-leaf dark:text-krishi-sprout" />
              <p className="mt-6 text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {t("blogPage.emptyTitle")}
              </p>
              <p className="mt-2 max-w-sm text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                {t("blogPage.empty")}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 min-[480px]:grid-cols-2 xl:grid-cols-3 xl:gap-10">
              {paginatedPosts.map((post, i) => (
                <ScrollReveal key={post.slug} delay={i * 50}>
                  <BlogPostCard post={post} />
                </ScrollReveal>
              ))}
            </div>
          )}

          <BlogPagination
            page={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </section>
    </main>
  );
}
