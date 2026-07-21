"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Calendar, GraduationCap, MapPin, Users } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  mockOfficerProfile,
  persistAddedTrainingSession,
  regionUnionOptions,
  trainingSessionTypeLabel,
  trainingSessionTypeOptions,
  type TrainingSession,
  type TrainingSessionType,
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
import { formatDisplayDate } from "@/lib/format-date";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const inputClassName =
  "h-11 rounded-xl border-krishi-mist bg-krishi-rice/50 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50";

function createTrainingSchema(t: (key: TranslationKey) => string) {
  return z.object({
    title: z
      .string()
      .min(1, t("officer.createSessionErrorTitle"))
      .min(3, t("officer.createSessionErrorTitleMin")),
    sessionType: z.enum(["workshop", "field_visit", "demo"]),
    date: z.string().min(1, t("officer.createSessionErrorDate")),
    location: z
      .string()
      .min(1, t("officer.createSessionErrorLocation"))
      .min(2, t("officer.createSessionErrorLocationMin")),
    union: z.string().optional(),
    description: z
      .string()
      .min(1, t("officer.createSessionErrorDesc"))
      .min(10, t("officer.createSessionErrorDescMin")),
    invitedCount: z
      .string()
      .optional()
      .refine((val) => !val || /^\d+$/.test(val), t("officer.createSessionErrorInvited")),
  });
}

type CreateTrainingValues = z.infer<ReturnType<typeof createTrainingSchema>>;

export function OfficerCreateTrainingSessionPage() {
  const { t, lang } = useLanguage();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const schema = useMemo(() => createTrainingSchema(t), [t]);

  const form = useForm<CreateTrainingValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      sessionType: "workshop",
      date: "",
      location: "",
      union: "",
      description: "",
      invitedCount: "",
    },
  });

  const watched = form.watch();
  const typeLabel = trainingSessionTypeLabel(watched.sessionType as TrainingSessionType, lang);
  const unionMeta = regionUnionOptions.find((u) => u.value === watched.union);

  async function onSubmit(values: CreateTrainingValues) {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));

    const sessionDate = new Date(values.date);
    const newSession: TrainingSession = {
      id: `tr-${Date.now()}`,
      titleBn: values.title,
      titleEn: values.title,
      date: sessionDate.toISOString(),
      locationBn: values.location,
      locationEn: values.location,
      descriptionBn: values.description,
      descriptionEn: values.description,
      invitedCount: values.invitedCount ? Number(values.invitedCount) : 0,
      past: sessionDate.getTime() < Date.now(),
      sessionType: values.sessionType,
      unionValue: values.union || undefined,
    };

    persistAddedTrainingSession(newSession);
    toast.success(t("officer.sessionAdded"));
    router.push("/officer/training");
    setSubmitting(false);
  }

  const regionName = lang === "bn" ? mockOfficerProfile.regionBn : mockOfficerProfile.regionEn;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        href="/officer/training"
        className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-krishi-soil transition-colors hover:text-krishi-soil/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-soil focus-visible:ring-offset-2 dark:text-krishi-sun dark:hover:text-krishi-sun/80"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("officer.createSessionBack")}
      </Link>

      <OfficerPageHeader
        title={t("officer.addSession")}
        description={t("officer.createSessionDesc").replace("{region}", regionName)}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StepCard icon={GraduationCap} label={t("officer.createSessionStep1")} />
        <StepCard icon={Calendar} label={t("officer.createSessionStep2")} />
        <StepCard icon={MapPin} label={t("officer.createSessionStep3")} />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="rounded-2xl border border-krishi-mist/80 bg-white p-6 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-8 lg:col-span-3">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <section>
                <h2 className="text-lg font-bold text-krishi-ink dark:text-krishi-dark-text">
                  {t("officer.createSessionSectionInfo")}
                </h2>
                <div className="mt-5 space-y-5">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("officer.sessionTitle")}</FormLabel>
                        <FormControl>
                          <Input
                            className={inputClassName}
                            placeholder={t("officer.createSessionTitlePlaceholder")}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="sessionType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("officer.createSessionType")}</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className={inputClassName}>
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {trainingSessionTypeOptions.map((opt) => (
                              <SelectItem key={opt.value} value={opt.value}>
                                {lang === "bn" ? opt.bn : opt.en}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("officer.sessionDesc")}</FormLabel>
                        <FormControl>
                          <Textarea
                            rows={4}
                            className="min-h-[100px] resize-y rounded-xl border-krishi-mist bg-krishi-rice/50 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50"
                            placeholder={t("officer.createSessionDescPlaceholder")}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </section>

              <section>
                <h2 className="text-lg font-bold text-krishi-ink dark:text-krishi-dark-text">
                  {t("officer.createSessionSectionSchedule")}
                </h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem className="sm:col-span-2">
                        <FormLabel>{t("officer.sessionDate")}</FormLabel>
                        <FormControl>
                          <Input type="datetime-local" className={inputClassName} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem className="sm:col-span-2">
                        <FormLabel>{t("officer.sessionLocation")}</FormLabel>
                        <FormControl>
                          <Input
                            className={inputClassName}
                            placeholder={t("officer.createSessionLocationPlaceholder")}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="union"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("officer.createSessionUnion")}</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className={inputClassName}>
                              <SelectValue placeholder={t("officer.createSessionUnionPlaceholder")} />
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
                  <FormField
                    control={form.control}
                    name="invitedCount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("officer.createSessionInvited")}</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min={0}
                            inputMode="numeric"
                            className={inputClassName}
                            placeholder="0"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </section>

              <div className="flex flex-col-reverse gap-3 border-t border-krishi-mist pt-6 dark:border-krishi-dark-border sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" className="h-11" asChild>
                  <Link href="/officer/training">{t("common.cancel")}</Link>
                </Button>
                <Button
                  type="submit"
                  className="h-11 gap-2 bg-krishi-soil hover:bg-krishi-soil/90"
                  disabled={submitting}
                >
                  <Users className="h-4 w-4" />
                  {submitting ? t("common.loading") : t("officer.createSessionSubmit")}
                </Button>
              </div>
            </form>
          </Form>
        </div>

        <div className="lg:col-span-2">
          <div className="sticky top-24 space-y-4">
            <div className="rounded-2xl border border-krishi-mist/80 bg-linear-to-b from-krishi-soil/5 to-krishi-sun/5 p-5 dark:border-krishi-dark-border dark:from-krishi-soil/10 dark:to-krishi-sun/5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-krishi-soil dark:text-krishi-sun">
                {t("officer.createSessionPreviewTitle")}
              </p>
              <h3 className="mt-3 text-lg font-bold text-krishi-ink dark:text-krishi-dark-text">
                {watched.title || t("officer.createSessionPreviewEmptyTitle")}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full border border-krishi-soil/20 bg-krishi-soil/10 px-2.5 py-0.5 text-xs font-semibold text-krishi-soil dark:border-krishi-sun/25 dark:bg-krishi-sun/10 dark:text-krishi-sun">
                  {typeLabel}
                </span>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
                {watched.description || t("officer.createSessionPreviewEmptyDesc")}
              </p>
              <div className="mt-5 space-y-2 border-t border-krishi-mist/80 pt-4 text-sm dark:border-krishi-dark-border">
                {watched.date ? (
                  <p className="text-krishi-ink/55 dark:text-krishi-dark-text/55">
                    <span className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                      {t("officer.sessionDate")}:
                    </span>{" "}
                    {formatDisplayDate(new Date(watched.date), lang)}
                  </p>
                ) : null}
                {watched.location ? (
                  <p className="text-krishi-ink/55 dark:text-krishi-dark-text/55">
                    <span className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                      {t("officer.sessionLocation")}:
                    </span>{" "}
                    {watched.location}
                  </p>
                ) : null}
                {unionMeta ? (
                  <p className="text-krishi-ink/55 dark:text-krishi-dark-text/55">
                    <span className="font-semibold text-krishi-ink dark:text-krishi-dark-text">
                      {t("officer.createSessionUnion")}:
                    </span>{" "}
                    {lang === "bn" ? unionMeta.bn : unionMeta.en}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepCard({ icon: Icon, label }: { icon: typeof GraduationCap; label: string }) {
  return (
    <div className="rounded-2xl border border-krishi-mist/80 bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
      <Icon className="h-5 w-5 text-krishi-soil dark:text-krishi-sun" />
      <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
        {label}
      </p>
    </div>
  );
}
