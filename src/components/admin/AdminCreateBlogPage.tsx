"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/components/admin/AdminShared";
import { createBlogPost, type BlogPostStatus } from "@/components/admin/admin-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { BlogRichEditor, normalizeBlogBody } from "@/components/admin/BlogRichEditor";
import { useLanguage } from "@/hooks/useLanguage";

export function AdminCreateBlogPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [titleBn, setTitleBn] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [excerptBn, setExcerptBn] = useState("");
  const [excerptEn, setExcerptEn] = useState("");
  const [bodyBn, setBodyBn] = useState("");
  const [bodyEn, setBodyEn] = useState("");
  const [status, setStatus] = useState<BlogPostStatus>("draft");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleBn.trim() || !titleEn.trim()) {
      toast.error(t("admin.blogFormError"));
      return;
    }
    const created = createBlogPost({
      titleBn: titleBn.trim(),
      titleEn: titleEn.trim(),
      excerptBn: excerptBn.trim(),
      excerptEn: excerptEn.trim(),
      bodyBn: normalizeBlogBody(bodyBn),
      bodyEn: normalizeBlogBody(bodyEn),
      status,
      authorBn: "AgriSense টিম",
      authorEn: "AgriSense Team",
      tags: [],
    });
    toast.success(t("admin.blogCreated"));
    router.push(`/admin/blog/${created.id}`);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Button asChild variant="ghost" size="sm" className="gap-2">
        <Link href="/admin/blog"><ArrowLeft className="h-4 w-4" />{t("admin.blogDetailBack")}</Link>
      </Button>
      <AdminPageHeader title={t("admin.addBlogPost")} description={t("admin.blogCreateDesc")} />
      <Card className="rounded-2xl border-krishi-mist shadow-sm">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t("admin.contentTitleBn")} htmlFor="titleBn"><Input id="titleBn" value={titleBn} onChange={(e) => setTitleBn(e.target.value)} required /></Field>
              <Field label={t("admin.contentTitleEn")} htmlFor="titleEn"><Input id="titleEn" value={titleEn} onChange={(e) => setTitleEn(e.target.value)} required /></Field>
            </div>
            <Field label={t("admin.contentExcerptBn")} htmlFor="excerptBn"><Textarea id="excerptBn" rows={2} value={excerptBn} onChange={(e) => setExcerptBn(e.target.value)} /></Field>
            <Field label={t("admin.contentExcerptEn")} htmlFor="excerptEn"><Textarea id="excerptEn" rows={2} value={excerptEn} onChange={(e) => setExcerptEn(e.target.value)} /></Field>
            <Field label={t("admin.contentBodyBn")} htmlFor="bodyBn">
              <BlogRichEditor id="bodyBn" value={bodyBn} onChange={setBodyBn} placeholder={t("admin.blogEditorPlaceholder")} />
            </Field>
            <Field label={t("admin.contentBodyEn")} htmlFor="bodyEn">
              <BlogRichEditor id="bodyEn" value={bodyEn} onChange={setBodyEn} placeholder={t("admin.blogEditorPlaceholder")} />
            </Field>
            <Field label={t("admin.colStatus")} htmlFor="status">
              <Select value={status} onValueChange={(v) => setStatus(v as BlogPostStatus)}>
                <SelectTrigger id="status"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">{t("admin.statusDraft")}</SelectItem>
                  <SelectItem value="published">{t("admin.statusPublished")}</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" asChild><Link href="/admin/blog">{t("common.cancel")}</Link></Button>
              <Button type="submit" className="bg-krishi-canopy">{t("admin.blogCreateSubmit")}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return <div className="space-y-2"><Label htmlFor={htmlFor}>{label}</Label>{children}</div>;
}
