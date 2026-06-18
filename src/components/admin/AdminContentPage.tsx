"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Save,
  Wheat,
  MessageSquareQuote,
  HelpCircle,
  FileText,
  Pencil,
  Trash2,
  MoreHorizontal,
} from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/components/admin/AdminShared";
import {
  marketPrices as initialPrices,
  testimonials as initialTestimonials,
  faqEntries as initialFaqs,
  blogPosts as initialBlog,
} from "@/components/admin/admin-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatNumber, formatShortDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

type BlogStatus = "published" | "draft" | "all";

export function AdminContentPage() {
  const { lang, t } = useLanguage();
  const [prices, setPrices] = useState(initialPrices);
  const [testimonialList, setTestimonialList] = useState(initialTestimonials);
  const [faqList, setFaqList] = useState(initialFaqs);
  const [blogList, setBlogList] = useState(initialBlog);

  const [search, setSearch] = useState("");
  const [blogFilter, setBlogFilter] = useState<BlogStatus>("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteType, setDeleteType] = useState<"testimonial" | "faq" | "blog" | "price" | null>(null);

  const stats = useMemo(
    () => ({
      prices: prices.length,
      testimonials: testimonialList.filter((x) => x.active).length,
      faqs: faqList.filter((x) => x.active).length,
      blogs: blogList.filter((x) => x.status === "published").length,
    }),
    [prices, testimonialList, faqList, blogList]
  );

  const q = search.toLowerCase().trim();

  const filteredPrices = prices.filter((p) => {
    const name = lang === "bn" ? p.cropBn : p.cropEn;
    return !q || name.toLowerCase().includes(q);
  });

  const filteredTestimonials = testimonialList.filter((tm) => {
    const name = lang === "bn" ? tm.nameBn : tm.nameEn;
    const quote = lang === "bn" ? tm.quoteBn : tm.quoteEn;
    return !q || name.toLowerCase().includes(q) || quote.toLowerCase().includes(q);
  });

  const filteredFaqs = faqList.filter((faq) => {
    const question = lang === "bn" ? faq.qBn : faq.qEn;
    const answer = lang === "bn" ? faq.aBn : faq.aEn;
    return !q || question.toLowerCase().includes(q) || answer.toLowerCase().includes(q);
  });

  const filteredBlog = blogList.filter((post) => {
    const title = lang === "bn" ? post.titleBn : post.titleEn;
    const matchSearch = !q || title.toLowerCase().includes(q);
    const matchStatus = blogFilter === "all" || post.status === blogFilter;
    return matchSearch && matchStatus;
  });

  const savePrices = () => {
    toast.success(t("admin.pricesSaved"));
  };

  const confirmDelete = () => {
    if (!deleteId || !deleteType) return;
    if (deleteType === "price") setPrices((p) => p.filter((x) => x.id !== deleteId));
    if (deleteType === "testimonial")
      setTestimonialList((p) => p.filter((x) => x.id !== deleteId));
    if (deleteType === "faq") setFaqList((p) => p.filter((x) => x.id !== deleteId));
    if (deleteType === "blog") setBlogList((p) => p.filter((x) => x.id !== deleteId));
    setDeleteId(null);
    setDeleteType(null);
    toast.success(t("admin.contentDeleted"));
  };

  const Toolbar = ({
    placeholder,
    action,
    extra,
  }: {
    placeholder: string;
    action?: React.ReactNode;
    extra?: React.ReactNode;
  }) => (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex-1 sm:max-w-xs">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-krishi-ink/40 dark:text-krishi-dark-text/40" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={placeholder}
          className="bg-white pl-9 dark:bg-krishi-dark-surface"
        />
      </div>
      <div className="flex gap-2">
        {extra}
        {action}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.navContent")}
        description={t("admin.contentDesc")}
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatMini
          icon={Wheat}
          label={t("admin.marketPricesCount")}
          value={formatNumber(stats.prices, lang)}
          accent="bg-krishi-canopy/10 text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
        />
        <StatMini
          icon={MessageSquareQuote}
          label={t("admin.activeTestimonials")}
          value={formatNumber(stats.testimonials, lang)}
          accent="bg-krishi-sun/20 text-krishi-soil"
        />
        <StatMini
          icon={HelpCircle}
          label={t("admin.activeFaqs")}
          value={formatNumber(stats.faqs, lang)}
          accent="bg-krishi-leaf/10 text-krishi-leaf"
        />
        <StatMini
          icon={FileText}
          label={t("admin.publishedBlogs")}
          value={formatNumber(stats.blogs, lang)}
          accent="bg-krishi-sprout/20 text-krishi-canopy dark:text-krishi-sprout"
        />
      </div>

      <Tabs
        defaultValue="prices"
        onValueChange={() => setSearch("")}
      >
        <TabsList className="h-auto w-full flex-wrap justify-start gap-1 border border-krishi-mist bg-white p-1 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
          <TabsTrigger value="prices" className="gap-2">
            <Wheat className="h-4 w-4" />
            {t("admin.tabMarketPrices")}
          </TabsTrigger>
          <TabsTrigger value="testimonials" className="gap-2">
            <MessageSquareQuote className="h-4 w-4" />
            {t("admin.tabTestimonials")}
          </TabsTrigger>
          <TabsTrigger value="faq" className="gap-2">
            <HelpCircle className="h-4 w-4" />
            {t("admin.tabFaq")}
          </TabsTrigger>
          <TabsTrigger value="blog" className="gap-2">
            <FileText className="h-4 w-4" />
            {t("admin.tabBlog")}
          </TabsTrigger>
        </TabsList>

        {/* Market Prices */}
        <TabsContent value="prices" className="mt-4">
          <Card className="overflow-hidden shadow-sm">
            <CardHeader className="border-b border-krishi-mist bg-krishi-mist/30 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-border/30">
              <Toolbar
                placeholder={t("admin.searchPrices")}
                action={
                  <Button size="sm" className="gap-2" onClick={savePrices}>
                    <Save className="h-4 w-4" />
                    {t("common.save")}
                  </Button>
                }
              />
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-krishi-mist bg-krishi-mist/20 hover:bg-krishi-mist/20 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20">
                    <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                      {t("admin.colCrop")}
                    </TableHead>
                    <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                      {t("admin.colPrice")} (৳)
                    </TableHead>
                    <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                      {t("admin.colUnit")}
                    </TableHead>
                    <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                      {t("admin.colUpdated")}
                    </TableHead>
                    <TableHead className="w-10" />
                  </TableRow>
                </TableHeader>
                <TableBody className="bg-white dark:bg-krishi-dark-surface">
                  {filteredPrices.map((p, i) => (
                    <TableRow
                      key={p.id}
                      className={cn(
                        "border-krishi-mist dark:border-krishi-dark-border",
                        i % 2 === 1 && "bg-krishi-mist/15 dark:bg-krishi-dark-border/10"
                      )}
                    >
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-krishi-canopy/10 text-xs font-semibold text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout">
                            {(lang === "bn" ? p.cropBn : p.cropEn).charAt(0)}
                          </div>
                          {lang === "bn" ? p.cropBn : p.cropEn}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={p.price}
                          onChange={(e) =>
                            setPrices((prev) =>
                              prev.map((x) =>
                                x.id === p.id
                                  ? { ...x, price: Number(e.target.value) }
                                  : x
                              )
                            )
                          }
                          className="h-9 w-28 bg-white font-mono dark:bg-krishi-dark-surface"
                        />
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{p.unit}</Badge>
                      </TableCell>
                      <TableCell className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                        {formatShortDate(p.updatedAt, lang)}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-krishi-danger"
                          onClick={() => {
                            setDeleteId(p.id);
                            setDeleteType("price");
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Testimonials */}
        <TabsContent value="testimonials" className="mt-4">
          <Card className="shadow-sm">
            <CardHeader className="border-b border-krishi-mist bg-krishi-mist/30 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-border/30">
              <Toolbar
                placeholder={t("admin.searchTestimonials")}
                action={
                  <Button size="sm" variant="outline" className="gap-2">
                    <Plus className="h-4 w-4" />
                    {t("admin.addTestimonial")}
                  </Button>
                }
              />
            </CardHeader>
            <CardContent className="space-y-3 p-4">
              {filteredTestimonials.length === 0 ? (
                <EmptyState message={t("admin.noContentFound")} />
              ) : (
                filteredTestimonials.map((tm) => (
                  <div
                    key={tm.id}
                    className="flex gap-4 rounded-xl border border-krishi-mist bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-krishi-sun/20 text-sm font-semibold text-krishi-soil">
                      {(lang === "bn" ? tm.nameBn : tm.nameEn).charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold">
                          {lang === "bn" ? tm.nameBn : tm.nameEn}
                        </p>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={tm.active}
                              onCheckedChange={(checked) =>
                                setTestimonialList((prev) =>
                                  prev.map((x) =>
                                    x.id === tm.id ? { ...x, active: checked } : x
                                  )
                                )
                              }
                            />
                            <span className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                              {tm.active ? t("admin.active") : t("admin.inactive")}
                            </span>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Pencil className="mr-2 h-4 w-4" />
                                {t("admin.editContent")}
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-krishi-danger"
                                onClick={() => {
                                  setDeleteId(tm.id);
                                  setDeleteType("testimonial");
                                }}
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                {t("admin.delete")}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
                        &ldquo;{lang === "bn" ? tm.quoteBn : tm.quoteEn}&rdquo;
                      </p>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* FAQ */}
        <TabsContent value="faq" className="mt-4">
          <Card className="shadow-sm">
            <CardHeader className="border-b border-krishi-mist bg-krishi-mist/30 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-border/30">
              <Toolbar
                placeholder={t("admin.searchFaq")}
                action={
                  <Button size="sm" variant="outline" className="gap-2">
                    <Plus className="h-4 w-4" />
                    {t("admin.addFaq")}
                  </Button>
                }
              />
            </CardHeader>
            <CardContent className="space-y-3 p-4">
              {filteredFaqs.length === 0 ? (
                <EmptyState message={t("admin.noContentFound")} />
              ) : (
                filteredFaqs.map((faq, i) => (
                  <div
                    key={faq.id}
                    className={cn(
                      "rounded-xl border border-krishi-mist bg-white p-4 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
                      !faq.active && "opacity-60"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-krishi-leaf/10 text-xs font-mono font-semibold text-krishi-leaf">
                          {formatNumber(i + 1, lang)}
                        </span>
                        <div>
                          <p className="font-medium">
                            {lang === "bn" ? faq.qBn : faq.qEn}
                          </p>
                          <p className="mt-1.5 text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                            {lang === "bn" ? faq.aBn : faq.aEn}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <Switch
                          checked={faq.active}
                          onCheckedChange={(checked) =>
                            setFaqList((prev) =>
                              prev.map((x) =>
                                x.id === faq.id ? { ...x, active: checked } : x
                              )
                            )
                          }
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-krishi-danger"
                          onClick={() => {
                            setDeleteId(faq.id);
                            setDeleteType("faq");
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Blog */}
        <TabsContent value="blog" className="mt-4">
          <Card className="overflow-hidden shadow-sm">
            <CardHeader className="border-b border-krishi-mist bg-krishi-mist/30 pb-4 dark:border-krishi-dark-border dark:bg-krishi-dark-border/30">
              <Toolbar
                placeholder={t("admin.searchBlog")}
                extra={
                  <Select
                    value={blogFilter}
                    onValueChange={(v) => setBlogFilter(v as BlogStatus)}
                  >
                    <SelectTrigger className="w-full bg-white sm:w-36 dark:bg-krishi-dark-surface">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t("admin.filterAll")}</SelectItem>
                      <SelectItem value="published">{t("admin.statusPublished")}</SelectItem>
                      <SelectItem value="draft">{t("admin.statusDraft")}</SelectItem>
                    </SelectContent>
                  </Select>
                }
                action={
                  <Button size="sm" variant="outline" className="gap-2">
                    <Plus className="h-4 w-4" />
                    {t("admin.addBlogPost")}
                  </Button>
                }
              />
            </CardHeader>
            <CardContent className="p-0">
              {filteredBlog.length === 0 ? (
                <EmptyState message={t("admin.noContentFound")} />
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow className="border-krishi-mist bg-krishi-mist/20 hover:bg-krishi-mist/20 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20">
                      <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                        {t("admin.colTitle")}
                      </TableHead>
                      <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                        {t("admin.colStatus")}
                      </TableHead>
                      <TableHead className="font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
                        {t("admin.colDate")}
                      </TableHead>
                      <TableHead className="w-10" />
                    </TableRow>
                  </TableHeader>
                  <TableBody className="bg-white dark:bg-krishi-dark-surface">
                    {filteredBlog.map((post, i) => (
                      <TableRow
                        key={post.id}
                        className={cn(
                          "border-krishi-mist dark:border-krishi-dark-border",
                          i % 2 === 1 && "bg-krishi-mist/15 dark:bg-krishi-dark-border/10"
                        )}
                      >
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 shrink-0 text-krishi-leaf" />
                            {lang === "bn" ? post.titleBn : post.titleEn}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              post.status === "published" ? "success" : "warning"
                            }
                          >
                            {post.status === "published"
                              ? t("admin.statusPublished")
                              : t("admin.statusDraft")}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
                          {formatShortDate(post.date, lang)}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Pencil className="mr-2 h-4 w-4" />
                                {t("admin.editContent")}
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-krishi-danger"
                                onClick={() => {
                                  setDeleteId(post.id);
                                  setDeleteType("blog");
                                }}
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                {t("admin.delete")}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog
        open={!!deleteId}
        onOpenChange={() => {
          setDeleteId(null);
          setDeleteType(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("admin.confirmDeleteContent")}</DialogTitle>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setDeleteId(null);
                setDeleteType(null);
              }}
            >
              {t("common.cancel")}
            </Button>
            <Button className="bg-krishi-danger" onClick={confirmDelete}>
              {t("admin.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function StatMini({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-4">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", accent)}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs text-krishi-ink/60 dark:text-krishi-dark-text/60">{label}</p>
          <p className="font-mono text-xl font-semibold text-krishi-canopy dark:text-krishi-sprout">
            {value}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <FileText className="mb-3 h-10 w-10 text-krishi-ink/20 dark:text-krishi-dark-text/20" />
      <p className="text-sm text-krishi-ink/50 dark:text-krishi-dark-text/50">{message}</p>
    </div>
  );
}
