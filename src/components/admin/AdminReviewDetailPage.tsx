"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteReview, getReviewById, patchReview, type AdminReview } from "@/components/admin/admin-data";
import { StarRating } from "@/components/admin/admin-reviews-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { formatShortDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";

export function AdminReviewDetailPage({ reviewId }: { reviewId: string }) {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const [review, setReview] = useState<AdminReview | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    setReview(getReviewById(reviewId) ?? null);
    setLoaded(true);
  }, [reviewId]);

  if (!loaded) return <div className="h-48 animate-pulse rounded-2xl bg-krishi-mist" />;
  if (!review) {
    return (
      <div className="py-20 text-center">
        <p>{t("admin.reviewNotFound")}</p>
        <Button asChild variant="outline" className="mt-4"><Link href="/admin/reviews">{t("admin.reviewDetailBack")}</Link></Button>
      </div>
    );
  }

  const save = () => {
    patchReview(review.id, review);
    toast.success(t("admin.contentUpdated"));
  };

  const remove = () => {
    deleteReview(review.id);
    toast.success(t("admin.contentDeleted"));
    router.push("/admin/reviews");
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex justify-between gap-3">
        <Button asChild variant="ghost" size="sm" className="gap-2">
          <Link href="/admin/reviews"><ArrowLeft className="h-4 w-4" />{t("admin.reviewDetailBack")}</Link>
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="text-krishi-danger" onClick={() => setDeleteOpen(true)}><Trash2 className="h-4 w-4" /></Button>
          <Button size="sm" className="gap-2 bg-krishi-canopy" onClick={save}><Save className="h-4 w-4" />{t("common.save")}</Button>
        </div>
      </div>

      <section className="rounded-2xl border border-krishi-mist bg-white p-6 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <StarRating rating={review.rating} size="md" />
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Switch checked={review.active} onCheckedChange={(active) => setReview({ ...review, active })} />
              <span className="text-sm">{t("admin.active")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={review.featured} onCheckedChange={(featured) => setReview({ ...review, featured })} />
              <span className="text-sm">{t("admin.reviewFeatured")}</span>
            </div>
          </div>
        </div>
        <h1 className="mt-4 text-xl font-semibold">{lang === "bn" ? review.nameBn : review.nameEn}</h1>
        <p className="text-sm text-krishi-ink/55">{lang === "bn" ? review.roleBn : review.roleEn}</p>
        <div className="mt-2 flex gap-2">
          <Badge variant="outline">{lang === "bn" ? review.districtBn : review.districtEn}</Badge>
          <Badge variant="secondary">{formatShortDate(review.createdAt, lang)}</Badge>
        </div>
      </section>

      <Card className="rounded-2xl border-krishi-mist shadow-sm">
        <CardContent className="space-y-4 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label>{t("admin.contentNameBn")}</Label><Input value={review.nameBn} onChange={(e) => setReview({ ...review, nameBn: e.target.value })} /></div>
            <div className="space-y-2"><Label>{t("admin.contentNameEn")}</Label><Input value={review.nameEn} onChange={(e) => setReview({ ...review, nameEn: e.target.value })} /></div>
          </div>
          <div className="space-y-2"><Label>{t("admin.reviewRating")}</Label>
            <Input type="number" min={1} max={5} value={review.rating} onChange={(e) => setReview({ ...review, rating: Math.min(5, Math.max(1, Number(e.target.value))) })} className="font-mono w-24" />
          </div>
          <div className="space-y-2"><Label>{t("admin.reviewTextBn")}</Label><Textarea rows={3} value={review.reviewBn} onChange={(e) => setReview({ ...review, reviewBn: e.target.value })} /></div>
          <div className="space-y-2"><Label>{t("admin.reviewTextEn")}</Label><Textarea rows={3} value={review.reviewEn} onChange={(e) => setReview({ ...review, reviewEn: e.target.value })} /></div>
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
