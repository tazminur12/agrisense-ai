import { notFound } from "next/navigation";
import {
  blogPosts,
  getBlogPostBySlug,
  getRelatedPosts,
} from "@/components/blog/blog-data";
import { BlogArticle } from "@/components/blog/BlogArticle";
import { BlogShareButtons } from "@/components/blog/BlogShareButtons";
import { RelatedPostCard, RelatedPostsTitle } from "@/components/blog/BlogRelated";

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
    <main className="flex flex-1 flex-col pb-16 sm:pb-20">
      <article>
        <div className="relative overflow-hidden bg-krishi-canopy/5 px-4 py-10 sm:px-6 sm:py-14 dark:bg-krishi-dark-surface/30">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,185,66,0.12)_0%,transparent_50%)]"
          />
          <div className="relative mx-auto max-w-3xl">
            <BlogArticle post={post} />
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <BlogShareButtons slug={post.slug} />

          {related.length > 0 ? (
            <section className="mt-16 border-t border-krishi-mist pt-12 dark:border-krishi-dark-border">
              <RelatedPostsTitle />
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((relatedPost) => (
                  <RelatedPostCard key={relatedPost.slug} post={relatedPost} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </article>
    </main>
  );
}
