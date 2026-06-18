import Image from "next/image";
import { notFound } from "next/navigation";
import {
  blogPosts,
  getBlogPostBySlug,
  getRelatedPosts,
  type BlogCategory,
} from "@/components/blog/blog-data";
import { BlogArticle } from "@/components/blog/BlogArticle";
import { BlogShareButtons } from "@/components/blog/BlogShareButtons";
import { RelatedPostCard, RelatedPostsTitle } from "@/components/blog/BlogRelated";
import type { TranslationKey } from "@/lib/translations";

const categoryLabelKeys: Record<BlogCategory, TranslationKey> = {
  "farming-tips": "blogPage.categoryFarmingTips",
  technology: "blogPage.categoryTechnology",
  "success-stories": "blogPage.categorySuccessStories",
};

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = getRelatedPosts(slug);

  return (
    <main className="flex flex-1 flex-col">
      <article>
        <div className="relative aspect-[21/9] max-h-[420px] w-full overflow-hidden sm:aspect-[2.4/1]">
          <Image
            src={post.featuredImage}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-krishi-canopy/70 via-krishi-canopy/20 to-transparent"
          />
        </div>

        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
          <BlogArticle
            post={post}
            categoryLabelKey={categoryLabelKeys[post.category]}
          />
          <BlogShareButtons slug={post.slug} />

          {related.length > 0 ? (
            <section className="mt-16 border-t border-krishi-mist pt-12 dark:border-krishi-dark-border">
              <RelatedPostsTitle />
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {related.map((relatedPost) => (
                  <RelatedPostCard
                    key={relatedPost.slug}
                    post={relatedPost}
                    categoryLabelKey={categoryLabelKeys[relatedPost.category]}
                  />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </article>
    </main>
  );
}
