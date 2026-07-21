"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, MapPin, Sprout, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import {
  mockOfficerProfile,
  persistAddedFarmer,
  regionCropOptions,
  regionUnionOptions,
  type RegionFarmer,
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
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

const inputClassName =
  "h-11 rounded-xl border-krishi-mist bg-krishi-rice/50 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50";

function createAddFarmerSchema(t: (key: TranslationKey) => string) {
  return z.object({
    farmerName: z
      .string()
      .min(1, t("officer.addFarmerErrorName"))
      .min(2, t("officer.addFarmerErrorNameMin")),
    phone: z
      .string()
      .min(1, t("officer.addFarmerErrorPhone"))
      .min(11, t("officer.addFarmerErrorPhoneMin")),
    farmName: z
      .string()
      .min(1, t("officer.addFarmerErrorFarm"))
      .min(2, t("officer.addFarmerErrorFarmMin")),
    village: z.string().min(1, t("officer.addFarmerErrorVillage")),
    union: z.string().min(1, t("officer.addFarmerErrorUnion")),
    crop: z.string().min(1, t("officer.addFarmerErrorCrop")),
    landSize: z.string().optional(),
    notes: z.string().optional(),
  });
}

type AddFarmerValues = z.infer<ReturnType<typeof createAddFarmerSchema>>;

export function OfficerAddFarmerPage() {
  const { t, lang } = useLanguage();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const schema = useMemo(() => createAddFarmerSchema(t), [t]);

  const form = useForm<AddFarmerValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      farmerName: "",
      phone: "",
      farmName: "",
      village: "",
      union: "",
      crop: "",
      landSize: "",
      notes: "",
    },
  });

  async function onSubmit(values: AddFarmerValues) {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));

    const unionMeta = regionUnionOptions.find((u) => u.value === values.union);
    const cropMeta = regionCropOptions.find((c) => c.value === values.crop);

    const newFarmer: RegionFarmer = {
      id: `rf-new-${Date.now()}`,
      farmerNameBn: values.farmerName,
      farmerNameEn: values.farmerName,
      farmNameBn: values.farmName,
      farmNameEn: values.farmName,
      villageBn: values.village,
      villageEn: values.village,
      unionBn: unionMeta?.bn ?? values.union,
      unionEn: unionMeta?.en ?? values.union,
      currentCropBn: cropMeta?.bn ?? values.crop,
      currentCropEn: cropMeta?.en ?? values.crop,
      lastReportDate: null,
      healthStatus: "healthy",
      lat: 23.89 + Math.random() * 0.04,
      lng: 89.12 + Math.random() * 0.04,
      diseaseHistoryCount: 0,
    };

    persistAddedFarmer(newFarmer);
    toast.success(t("officer.farmerAdded"));
    router.push("/officer/region");
    setSubmitting(false);
  }

  const regionName = lang === "bn" ? mockOfficerProfile.regionBn : mockOfficerProfile.regionEn;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/officer/region"
        className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-krishi-soil transition-colors hover:text-krishi-soil/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-soil focus-visible:ring-offset-2 dark:text-krishi-sun dark:hover:text-krishi-sun/80"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("officer.addFarmerBack")}
      </Link>

      <OfficerPageHeader
        title={t("officer.addFarmerTitle")}
        description={t("officer.addFarmerDesc").replace("{region}", regionName)}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-krishi-mist/80 bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
          <User className="h-5 w-5 text-krishi-soil dark:text-krishi-sun" />
          <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {t("officer.addFarmerStep1")}
          </p>
        </div>
        <div className="rounded-2xl border border-krishi-mist/80 bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
          <Sprout className="h-5 w-5 text-krishi-soil dark:text-krishi-sun" />
          <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {t("officer.addFarmerStep2")}
          </p>
        </div>
        <div className="rounded-2xl border border-krishi-mist/80 bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
          <MapPin className="h-5 w-5 text-krishi-soil dark:text-krishi-sun" />
          <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {t("officer.addFarmerStep3")}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-krishi-mist/80 bg-white p-6 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <section>
              <h2 className="text-lg font-bold text-krishi-ink dark:text-krishi-dark-text">
                {t("officer.addFarmerSectionPersonal")}
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="farmerName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("officer.addFarmerName")}</FormLabel>
                      <FormControl>
                        <Input className={inputClassName} autoComplete="name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("officer.addFarmerPhone")}</FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          inputMode="tel"
                          className={inputClassName}
                          autoComplete="tel"
                          placeholder="01XXXXXXXXX"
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
                {t("officer.addFarmerSectionFarm")}
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="farmName"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel>{t("officer.addFarmerFarmName")}</FormLabel>
                      <FormControl>
                        <Input className={inputClassName} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="crop"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("officer.addFarmerCrop")}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className={inputClassName}>
                            <SelectValue placeholder={t("officer.addFarmerCropPlaceholder")} />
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
                <FormField
                  control={form.control}
                  name="landSize"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("officer.addFarmerLand")}</FormLabel>
                      <FormControl>
                        <Input
                          className={inputClassName}
                          placeholder={t("officer.addFarmerLandPlaceholder")}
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
                {t("officer.addFarmerSectionLocation")}
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="village"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("officer.addFarmerVillage")}</FormLabel>
                      <FormControl>
                        <Input className={inputClassName} {...field} />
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
                      <FormLabel>{t("officer.addFarmerUnion")}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className={inputClassName}>
                            <SelectValue placeholder={t("officer.addFarmerUnionPlaceholder")} />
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
                  name="notes"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel>{t("officer.addFarmerNotes")}</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={3}
                          className="min-h-[100px] resize-y rounded-xl border-krishi-mist bg-krishi-rice/50 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50"
                          placeholder={t("officer.addFarmerNotesPlaceholder")}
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
                <Link href="/officer/region">{t("common.cancel")}</Link>
              </Button>
              <Button
                type="submit"
                className="h-11 bg-krishi-soil hover:bg-krishi-soil/90 dark:bg-krishi-soil"
                disabled={submitting}
              >
                {submitting ? t("common.loading") : t("officer.addFarmerSubmit")}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
