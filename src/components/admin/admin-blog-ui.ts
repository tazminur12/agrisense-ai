import type { BlogPostStatus } from "@/components/admin/admin-data";
import type { TranslationKey } from "@/lib/translations";

export const BLOG_STATUS_LABEL: Record<BlogPostStatus, TranslationKey> = {
  published: "admin.statusPublished",
  draft: "admin.statusDraft",
};

export const BLOG_STATUS_VARIANT: Record<BlogPostStatus, "success" | "warning"> = {
  published: "success",
  draft: "warning",
};
