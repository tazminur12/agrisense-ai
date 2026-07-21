"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, Star } from "lucide-react";
import { AdminReviewListCard } from "@/components/admin/AdminReviewListCard";
import { AdminPageHeader, AdminPagination } from "@/components/admin/AdminShared";
import { loadReviews, type AdminReview } from "@/components/admin/admin-data";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 6;
type ReviewTab = "all" | "active" | "featured";

export function AdminReviewsPage() {
  const { lang, t } = useLanguage();
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [tab, setTab] = useState<ReviewTab>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => setReviews(loadReviews()), []);

  const stats = useMemo(() => ({
    total: reviews.length,
    active: reviews.filter((r) => r.active).length,
    featured: reviews.filter((r) => r.featured).length,
    avgRating: reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0,
  }), [reviews]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return reviews.filter((r) => {
      const name = lang === "bn" ? r.nameBn : r.nameEn;
      const text = lang === "bn" ? r.reviewBn : r.reviewEn;
      const matchSearch = !q || name.toLowerCase().includes(q) || text.toLowerCase().includes(q);
      const matchTab =
        tab === "all" ||
        (tab === "active" ? r.active : r.featured);
      return matchSearch && matchTab;
    });
  }, [reviews, search, tab, lang]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const tabs: { id: ReviewTab; label: string; count: number }[] = [
    { id: "all", label: t("admin.filterAll"), count: stats.total },
    { id: "active", label: t("admin.active"), count: stats.active },
    { id: "featured", label: t("admin.reviewFeatured"), count: stats.featured },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader title={t("admin.navReviews")} description={t("admin.reviewsDesc")} />

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label={t("admin.reviewsTotalCount")} value={formatNumber(stats.total, lang)} />
        <Stat label={t("admin.reviewsActiveCount")} value={formatNumber(stats.active, lang)} />
        <Stat label={t("admin.reviewsAvgRating")} value={stats.avgRating.toFixed(1)} />
      </div>

      <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm">
        <CardHeader className="space-y-4 border-b border-krishi-mist bg-krishi-rice/50 pb-4">
          <div className="flex flex-wrap gap-2">
            {tabs.map((item) => (
              <button key={item.id} type="button" onClick={() => { setTab(item.id); setPage(1); }}
                className={cn("inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium",
                  tab === item.id ? "border-krishi-canopy bg-krishi-canopy text-white" : "border-krishi-mist bg-white text-krishi-ink/70")}>
                {item.label}<span className="font-mono text-xs opacity-80">{formatNumber(item.count, lang)}</span>
              </button>
            ))}
          </div>
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40" />
            <Input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder={t("admin.searchReviews")} className="rounded-xl pl-9" />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          {paged.length === 0 ? (
            <p className="py-16 text-center text-sm text-krishi-ink/50">{t("admin.noReviewsFound")}</p>
          ) : (
            <>
              <div className="grid gap-4 lg:grid-cols-2">{paged.map((r) => <AdminReviewListCard key={r.id} review={r} />)}</div>
              <AdminPagination page={page} totalPages={totalPages} onPageChange={setPage} label={`${formatNumber(filtered.length, lang)} ${t("admin.reviewsListed")}`} />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card className="rounded-2xl border-krishi-mist shadow-sm">
      <CardContent className="flex items-center gap-3 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-sun/15 text-krishi-soil"><Star className="h-5 w-5" /></div>
        <div><p className="text-xs text-krishi-ink/60">{label}</p><p className="font-mono text-xl font-semibold">{value}</p></div>
      </CardContent>
    </Card>
  );
}
