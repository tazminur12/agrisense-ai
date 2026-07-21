"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  deleteBlogPost,
  getBlogPostById,
  patchBlogPost,
  type AdminBlogPost,
  type BlogPostStatus,
} from "@/components/admin/admin-data";
import { BLOG_STATUS_LABEL, BLOG_STATUS_VARIANT } from "@/components/admin/admin-blog-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BlogRichEditor } from "@/components/admin/BlogRichEditor";
import { formatShortDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

export function AdminBlogDetailPage({ blogId }: { blogId: string }) {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const [post, setPost] = useState<AdminBlogPost | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    setPost(getBlogPostById(blogId) ?? null);
    setLoaded(true);
  }, [blogId]);

  if (!loaded) return <div className="h-48 animate-pulse rounded-2xl bg-krishi-mist" />;
  if (!post) {
    return (
      <div className="py-20 text-center">
        <p>{t("admin.contentNotFound")}</p>
        <Button asChild variant="outline" className="mt-4"><Link href="/admin/blog">{t("admin.blogDetailBack")}</Link></Button>
      </div>
    );
  }

  const save = () => {
    patchBlogPost(post.id, post);
    toast.success(t("admin.contentUpdated"));
  };

  const toggleStatus = (status: BlogPostStatus) => {
    setPost({ ...post, status });
    patchBlogPost(post.id, { status });
    toast.success(t("admin.contentUpdated"));
  };

  const remove = () => {
    deleteBlogPost(post.id);
    toast.success(t("admin.contentDeleted"));
    router.push("/admin/blog");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex justify-between gap-3">
        <Button asChild variant="ghost" size="sm" className="gap-2">
          <Link href="/admin/blog"><ArrowLeft className="h-4 w-4" />{t("admin.blogDetailBack")}</Link>
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="text-krishi-danger" onClick={() => setDeleteOpen(true)}><Trash2 className="h-4 w-4" /></Button>
          <Button size="sm" className="gap-2 bg-krishi-canopy" onClick={save}><Save className="h-4 w-4" />{t("common.save")}</Button>
        </div>
      </div>

      <section className="rounded-2xl border border-krishi-mist bg-white p-6 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Badge variant={BLOG_STATUS_VARIANT[post.status]}>{t(BLOG_STATUS_LABEL[post.status])}</Badge>
          {post.status === "draft" ? (
            <Button size="sm" onClick={() => toggleStatus("published")}>{t("admin.contentPublish")}</Button>
          ) : (
            <Button size="sm" variant="outline" onClick={() => toggleStatus("draft")}>{t("admin.contentUnpublish")}</Button>
          )}
        </div>
        <h1 className="mt-3 text-2xl font-semibold">{lang === "bn" ? post.titleBn : post.titleEn}</h1>
        <p className="mt-1 text-sm text-krishi-ink/50">{formatShortDate(post.date, lang)}</p>
      </section>

      <Card className="rounded-2xl border-krishi-mist shadow-sm">
        <CardContent className="space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label>{t("admin.contentTitleBn")}</Label><Input value={post.titleBn} onChange={(e) => setPost({ ...post, titleBn: e.target.value })} /></div>
            <div className="space-y-2"><Label>{t("admin.contentTitleEn")}</Label><Input value={post.titleEn} onChange={(e) => setPost({ ...post, titleEn: e.target.value })} /></div>
          </div>
          <div className="space-y-2"><Label>{t("admin.contentExcerptBn")}</Label><Textarea rows={2} value={post.excerptBn} onChange={(e) => setPost({ ...post, excerptBn: e.target.value })} /></div>
          <div className="space-y-2"><Label>{t("admin.contentExcerptEn")}</Label><Textarea rows={2} value={post.excerptEn} onChange={(e) => setPost({ ...post, excerptEn: e.target.value })} /></div>
          <div className="space-y-2">
            <Label htmlFor="bodyBn">{t("admin.contentBodyBn")}</Label>
            <BlogRichEditor id="bodyBn" value={post.bodyBn} onChange={(bodyBn) => setPost({ ...post, bodyBn })} placeholder={t("admin.blogEditorPlaceholder")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bodyEn">{t("admin.contentBodyEn")}</Label>
            <BlogRichEditor id="bodyEn" value={post.bodyEn} onChange={(bodyEn) => setPost({ ...post, bodyEn })} placeholder={t("admin.blogEditorPlaceholder")} />
          </div>
        </CardContent>
      </Card>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("admin.confirmDeleteContent")}</DialogTitle></DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>{t("common.cancel")}</Button>
            <Button className="bg-krishi-danger" onClick={remove}>{t("admin.delete")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
