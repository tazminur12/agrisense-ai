"use client";

import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/components/blog/blog-data";
import { Badge } from "@/components/ui/badge";
import type { TranslationKey } from "@/lib/translations";
import { useLanguage } from "@/hooks/useLanguage";

export function RelatedPostsTitle() {
  const { t } = useLanguage();
  return (
    <h2 className="text-xl font-bold text-krishi-canopy dark:text-krishi-dark-text">
      {t("blogPage.relatedTitle")}
    </h2>
  );
}

export function RelatedPostCard({
  post,
  categoryLabelKey,
}: {
  post: BlogPost;
  categoryLabelKey: TranslationKey;
}) {
  const { t } = useLanguage();

  return (
    <article className="overflow-hidden rounded-xl border border-krishi-mist dark:border-krishi-dark-border">
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10]">
        <Image
          src={post.featuredImage}
          alt=""
          fill
          className="object-cover"
          sizes="33vw"
        />
      </Link>
      <div className="p-4">
        <Badge variant="secondary" className="text-xs">
          {t(categoryLabelKey)}
        </Badge>
        <h3 className="mt-2 line-clamp-2 text-sm font-semibold leading-snug">
          <Link
            href={`/blog/${post.slug}`}
            className="text-krishi-ink hover:text-krishi-leaf dark:text-krishi-dark-text"
          >
            {post.title}
          </Link>
        </h3>
      </div>
    </article>
  );
}
