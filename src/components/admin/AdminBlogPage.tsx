"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FileText, Plus, Search } from "lucide-react";
import { AdminBlogListCard } from "@/components/admin/AdminBlogListCard";
import { AdminPageHeader, AdminPagination } from "@/components/admin/AdminShared";
import { loadBlogPosts, type AdminBlogPost } from "@/components/admin/admin-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatNumber } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 6;
type BlogTab = "all" | "published" | "draft";

export function AdminBlogPage() {
  const { lang, t } = useLanguage();
  const [posts, setPosts] = useState<AdminBlogPost[]>([]);
  const [tab, setTab] = useState<BlogTab>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => setPosts(loadBlogPosts()), []);

  const stats = useMemo(
    () => ({
      total: posts.length,
      published: posts.filter((p) => p.status === "published").length,
      draft: posts.filter((p) => p.status === "draft").length,
    }),
    [posts]
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return posts.filter((p) => {
      const title = lang === "bn" ? p.titleBn : p.titleEn;
      const matchSearch = !q || title.toLowerCase().includes(q);
      const matchTab = tab === "all" || p.status === tab;
      return matchSearch && matchTab;
    });
  }, [posts, search, tab, lang]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const tabs: { id: BlogTab; label: string; count: number }[] = [
    { id: "all", label: t("admin.filterAll"), count: stats.total },
    { id: "published", label: t("admin.statusPublished"), count: stats.published },
    { id: "draft", label: t("admin.statusDraft"), count: stats.draft },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navBlog")}
        description={t("admin.blogDesc")}
        action={
          <Button asChild className="gap-2 bg-krishi-canopy">
            <Link href="/admin/blog/create">
              <Plus className="h-4 w-4" />
              {t("admin.addBlogPost")}
            </Link>
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <MiniStat icon={FileText} label={t("admin.blogTotalCount")} value={formatNumber(stats.total, lang)} />
        <MiniStat icon={FileText} label={t("admin.publishedBlogs")} value={formatNumber(stats.published, lang)} />
        <MiniStat icon={FileText} label={t("admin.blogDraftCount")} value={formatNumber(stats.draft, lang)} />
      </div>

      <Card className="overflow-hidden rounded-2xl border-krishi-mist shadow-sm">
        <CardHeader className="space-y-4 border-b border-krishi-mist bg-krishi-rice/50 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40">
          <div className="flex flex-wrap gap-2">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => { setTab(item.id); setPage(1); }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium",
                  tab === item.id
                    ? "border-krishi-canopy bg-krishi-canopy text-white"
                    : "border-krishi-mist bg-white text-krishi-ink/70"
                )}
              >
                {item.label}
                <span className="font-mono text-xs opacity-80">{formatNumber(item.count, lang)}</span>
              </button>
            ))}
          </div>
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40" />
            <Input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder={t("admin.searchBlog")} className="rounded-xl pl-9" />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          {paged.length === 0 ? (
            <p className="py-16 text-center text-sm text-krishi-ink/50">{t("admin.noContentFound")}</p>
          ) : (
            <>
              <div className="grid gap-4 lg:grid-cols-2">{paged.map((p) => <AdminBlogListCard key={p.id} post={p} />)}</div>
              <AdminPagination page={page} totalPages={totalPages} onPageChange={setPage} label={`${formatNumber(filtered.length, lang)} ${t("admin.blogListed")}`} />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function MiniStat({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <Card className="rounded-2xl border-krishi-mist shadow-sm">
      <CardContent className="flex items-center gap-3 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-krishi-sun/15 text-krishi-soil"><Icon className="h-5 w-5" /></div>
        <div><p className="text-xs text-krishi-ink/60">{label}</p><p className="font-mono text-xl font-semibold">{value}</p></div>
      </CardContent>
    </Card>
  );
}
