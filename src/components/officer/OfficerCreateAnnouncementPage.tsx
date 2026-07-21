"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Calendar, Megaphone, Send, Users } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  buildAnnouncementAudience,
  estimateAnnouncementReach,
  mockOfficerProfile,
  persistAddedAnnouncement,
  regionCropOptions,
  regionUnionOptions,
  type AnnouncementAudienceType,
  type OfficerAnnouncement,
} from "@/components/officer/officer-data";
import { OfficerPageHeader } from "@/components/officer/OfficerShared";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const inputClassName =
  "h-11 rounded-xl border-krishi-mist bg-krishi-rice/50 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50";

function createAnnouncementSchema(t: (key: TranslationKey) => string) {
  return z
    .object({
      title: z.string().min(1, t("officer.createAnnErrorTitle")).min(3, t("officer.createAnnErrorTitleMin")),
      body: z.string().min(1, t("officer.createAnnErrorBody")).min(10, t("officer.createAnnErrorBodyMin")),
      audienceType: z.enum(["all", "union", "crop"]),
      union: z.string().optional(),
      crop: z.string().optional(),
      priority: z.enum(["normal", "urgent"]),
      deliveryMode: z.enum(["now", "schedule"]),
      scheduledDate: z.string().optional(),
    })
    .superRefine((data, ctx) => {
      if (data.audienceType === "union" && !data.union) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: t("officer.createAnnErrorUnion"),
          path: ["union"],
        });
      }
      if (data.audienceType === "crop" && !data.crop) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: t("officer.createAnnErrorCrop"),
          path: ["crop"],
        });
      }
      if (data.deliveryMode === "schedule" && !data.scheduledDate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: t("officer.createAnnErrorDate"),
          path: ["scheduledDate"],
        });
      }
    });
}

type CreateAnnouncementValues = z.infer<ReturnType<typeof createAnnouncementSchema>>;

export function OfficerCreateAnnouncementPage() {
  const { t, lang } = useLanguage();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const schema = useMemo(() => createAnnouncementSchema(t), [t]);

  const form = useForm<CreateAnnouncementValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      body: "",
      audienceType: "all",
      union: "",
      crop: "",
      priority: "normal",
      deliveryMode: "now",
      scheduledDate: "",
    },
  });

  const watched = form.watch();
  const previewAudience = buildAnnouncementAudience(
    watched.audienceType as AnnouncementAudienceType,
    watched.union,
    watched.crop
  );

  async function onSubmit(values: CreateAnnouncementValues) {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));

    const audience = buildAnnouncementAudience(
      values.audienceType,
      values.union,
      values.crop
    );
    const isScheduled = values.deliveryMode === "schedule";
    const scheduledFor = isScheduled && values.scheduledDate
      ? new Date(values.scheduledDate).toISOString()
      : null;

    const newAnnouncement: OfficerAnnouncement = {
      id: `ann-${Date.now()}`,
      titleBn: values.title,
      titleEn: values.title,
      bodyBn: values.body,
      bodyEn: values.body,
      audienceBn: audience.audienceBn,
      audienceEn: audience.audienceEn,
      audienceType: values.audienceType,
      sentAt: isScheduled && scheduledFor ? scheduledFor : new Date().toISOString(),
      reachCount: isScheduled ? 0 : estimateAnnouncementReach(values.audienceType),
      scheduled: isScheduled,
      scheduledFor,
      priority: values.priority,
    };

    persistAddedAnnouncement(newAnnouncement);
    toast.success(
      isScheduled ? t("officer.announcementScheduled") : t("officer.announcementSent")
    );
    router.push("/officer/announcements");
    setSubmitting(false);
  }

  const regionName = lang === "bn" ? mockOfficerProfile.regionBn : mockOfficerProfile.regionEn;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        href="/officer/announcements"
        className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-krishi-soil transition-colors hover:text-krishi-soil/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-soil focus-visible:ring-offset-2 dark:text-krishi-sun dark:hover:text-krishi-sun/80"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("officer.createAnnBack")}
      </Link>

      <OfficerPageHeader
        title={t("officer.createAnnouncement")}
        description={t("officer.createAnnDesc").replace("{region}", regionName)}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StepCard icon={Megaphone} label={t("officer.createAnnStep1")} />
        <StepCard icon={Users} label={t("officer.createAnnStep2")} />
        <StepCard icon={Send} label={t("officer.createAnnStep3")} />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="rounded-2xl border border-krishi-mist/80 bg-white p-6 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-8 lg:col-span-3">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <section>
                <h2 className="text-lg font-bold text-krishi-ink dark:text-krishi-dark-text">
                  {t("officer.createAnnSectionContent")}
                </h2>
                <div className="mt-5 space-y-5">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("officer.annTitle")}</FormLabel>
                        <FormControl>
                          <Input
                            className={inputClassName}
                            placeholder={t("officer.createAnnTitlePlaceholder")}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="body"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("officer.annBody")}</FormLabel>
                        <FormControl>
                          <Textarea
                            rows={5}
                            className="min-h-[120px] resize-y rounded-xl border-krishi-mist bg-krishi-rice/50 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50"
                            placeholder={t("officer.createAnnBodyPlaceholder")}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="priority"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("officer.createAnnPriority")}</FormLabel>
                        <Tabs value={field.value} onValueChange={field.onChange}>
                          <TabsList className="grid h-auto w-full grid-cols-2">
                            <TabsTrigger value="normal" className="min-h-10">
                              {t("officer.createAnnPriorityNormal")}
                            </TabsTrigger>
                            <TabsTrigger value="urgent" className="min-h-10">
                              {t("officer.createAnnPriorityUrgent")}
                            </TabsTrigger>
                          </TabsList>
                        </Tabs>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </section>

              <section>
                <h2 className="text-lg font-bold text-krishi-ink dark:text-krishi-dark-text">
                  {t("officer.createAnnSectionAudience")}
                </h2>
                <div className="mt-5 space-y-5">
                  <FormField
                    control={form.control}
                    name="audienceType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("officer.annAudience")}</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className={inputClassName}>
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="all">{t("officer.audienceAll")}</SelectItem>
                            <SelectItem value="union">{t("officer.audienceVillage")}</SelectItem>
                            <SelectItem value="crop">{t("officer.audienceCrop")}</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {watched.audienceType === "union" ? (
                    <FormField
                      control={form.control}
                      name="union"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("officer.createAnnUnion")}</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger className={inputClassName}>
                                <SelectValue placeholder={t("officer.createAnnUnionPlaceholder")} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {regionUnionOptions.map((union) => (
                                <SelectItem key={union.value} value={union.value}>
                                  {lang === "bn" ? union.bn : union.en}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ) : null}

                  {watched.audienceType === "crop" ? (
                    <FormField
                      control={form.control}
                      name="crop"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("officer.createAnnCrop")}</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger className={inputClassName}>
                                <SelectValue placeholder={t("officer.createAnnCropPlaceholder")} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {regionCropOptions.map((crop) => (
                                <SelectItem key={crop.value} value={crop.value}>
                                  {lang === "bn" ? crop.bn : crop.en}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ) : null}
                </div>
              </section>

              <section>
                <h2 className="text-lg font-bold text-krishi-ink dark:text-krishi-dark-text">
                  {t("officer.createAnnSectionDelivery")}
                </h2>
                <div className="mt-5 space-y-5">
                  <FormField
                    control={form.control}
                    name="deliveryMode"
                    render={({ field }) => (
                      <FormItem>
                        <Tabs value={field.value} onValueChange={field.onChange}>
                          <TabsList className="grid h-auto w-full grid-cols-2">
                            <TabsTrigger value="now" className="min-h-10 gap-1.5">
                              <Send className="h-3.5 w-3.5" />
                              {t("officer.createAnnDeliveryNow")}
                            </TabsTrigger>
                            <TabsTrigger value="schedule" className="min-h-10 gap-1.5">
                              <Calendar className="h-3.5 w-3.5" />
                              {t("officer.createAnnDeliverySchedule")}
                            </TabsTrigger>
                          </TabsList>
                        </Tabs>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {watched.deliveryMode === "schedule" ? (
                    <FormField
                      control={form.control}
                      name="scheduledDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("officer.createAnnScheduledDate")}</FormLabel>
                          <FormControl>
                            <Input type="datetime-local" className={inputClassName} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ) : null}
                </div>
              </section>

              <div className="flex flex-col-reverse gap-3 border-t border-krishi-mist pt-6 dark:border-krishi-dark-border sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" className="h-11" asChild>
                  <Link href="/officer/announcements">{t("common.cancel")}</Link>
                </Button>
                <Button
                  type="submit"
                  className="h-11 gap-2 bg-krishi-soil hover:bg-krishi-soil/90"
                  disabled={submitting}
                >
                  <Send className="h-4 w-4" />
                  {submitting
                    ? t("common.loading")
                    : watched.deliveryMode === "schedule"
                      ? t("officer.createAnnScheduleSubmit")
                      : t("officer.sendAnnouncement")}
                </Button>
              </div>
            </form>
          </Form>
        </div>

        <div className="lg:col-span-2">
          <div className="sticky top-24 rounded-2xl border border-krishi-mist/80 bg-linear-to-b from-krishi-soil/5 to-krishi-sun/5 p-5 dark:border-krishi-dark-border dark:from-krishi-soil/10 dark:to-krishi-sun/5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-krishi-soil dark:text-krishi-sun">
              {t("officer.createAnnPreviewTitle")}
            </p>
            <h3 className="mt-3 text-lg font-bold text-krishi-ink dark:text-krishi-dark-text">
              {watched.title || t("officer.createAnnPreviewEmptyTitle")}
            </h3>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
              {watched.body || t("officer.createAnnPreviewEmptyBody")}
            </p>
            <div className="mt-5 space-y-2 border-t border-krishi-mist/80 pt-4 text-sm dark:border-krishi-dark-border">
              <p className="text-krishi-ink/55 dark:text-krishi-dark-text/55">
                <span className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {t("officer.annAudience")}:
                </span>{" "}
                {lang === "bn" ? previewAudience.audienceBn : previewAudience.audienceEn}
              </p>
              <p className="text-krishi-ink/55 dark:text-krishi-dark-text/55">
                <span className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                  {t("officer.createAnnPriority")}:
                </span>{" "}
                {watched.priority === "urgent"
                  ? t("officer.createAnnPriorityUrgent")
                  : t("officer.createAnnPriorityNormal")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepCard({ icon: Icon, label }: { icon: typeof Megaphone; label: string }) {
  return (
    <div className="rounded-2xl border border-krishi-mist/80 bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <Icon className="h-5 w-5 text-krishi-soil dark:text-krishi-sun" />
      <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
        {label}
      </p>
    </div>
  );
}
