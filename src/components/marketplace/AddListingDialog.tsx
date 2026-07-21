"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImagePlus, Loader2, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLanguage } from "@/hooks/useLanguage";
import {
  createListingSchema,
  type ListingFormValues,
} from "@/lib/marketplace-schemas";
import { CATEGORY_KEYS } from "@/components/marketplace/marketplace-utils";
import type { ProductCategory } from "@/components/marketplace/marketplace-data";

const categories: ProductCategory[] = [
  "vegetables",
  "fruits",
  "grains",
  "dairy",
];

const MAX_IMAGES = 4;

interface AddListingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: ListingFormValues, images: File[]) => Promise<void> | void;
  submitting?: boolean;
}

export function AddListingDialog({
  open,
  onOpenChange,
  onSubmit,
  submitting = false,
}: AddListingDialogProps) {
  const { t } = useLanguage();
  const schema = createListingSchema(t);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const form = useForm<ListingFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      nameBn: "",
      nameEn: "",
      category: "vegetables",
      quantity: 1,
      unitBn: "কেজি",
      unitEn: "kg",
      pricePerUnit: 0,
      descriptionBn: "",
      descriptionEn: "",
    },
  });

  useEffect(() => {
    if (open) {
      form.reset();
      setImageFiles([]);
      setPreviews((prev) => {
        prev.forEach((url) => URL.revokeObjectURL(url));
        return [];
      });
    }
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previews]);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    const remaining = MAX_IMAGES - imageFiles.length;
    const toAdd = files.slice(0, remaining);
    if (toAdd.length === 0) return;

    setImageFiles((prev) => [...prev, ...toAdd]);
    setPreviews((prev) => [
      ...prev,
      ...toAdd.map((f) => URL.createObjectURL(f)),
    ]);
    e.target.value = "";
  };

  const removeImage = (index: number) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => {
      const url = prev[index];
      if (url) URL.revokeObjectURL(url);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleSubmit = async (values: ListingFormValues) => {
    await onSubmit(values, imageFiles);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        closeLabel={t("common.cancel")}
        className="max-h-[90vh] max-w-lg overflow-y-auto border-krishi-mist/80 bg-krishi-rice dark:border-krishi-dark-border dark:bg-krishi-dark-surface"
      >
        <DialogHeader>
          <DialogTitle className="font-display-en text-xl tracking-tight">
            {t("marketplace.listNewProduct")}
          </DialogTitle>
          <p className="text-sm text-krishi-ink/60 dark:text-krishi-dark-text/60">
            {t("marketplace.publishHint")}
          </p>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="nameBn"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("marketplace.productNameBn")}</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-11" disabled={submitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="nameEn"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("marketplace.productNameEn")}</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-11" disabled={submitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("marketplace.category")}</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    disabled={submitting}
                  >
                    <FormControl>
                      <SelectTrigger className="h-11">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {t(CATEGORY_KEYS[cat])}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-4 sm:grid-cols-3">
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("marketplace.quantity")}</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0"
                        className="h-11 font-mono"
                        disabled={submitting}
                        {...field}
                        onChange={(e) => field.onChange(e.target.valueAsNumber)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="unitBn"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("marketplace.unitBn")}</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-11" disabled={submitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="unitEn"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("marketplace.unitEn")}</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-11" disabled={submitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="pricePerUnit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("marketplace.pricePerUnit")}</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      className="h-11 font-mono"
                      disabled={submitting}
                      {...field}
                      onChange={(e) => field.onChange(e.target.valueAsNumber)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="descriptionBn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("marketplace.descriptionBn")}</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={3} disabled={submitting} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="descriptionEn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("marketplace.descriptionEn")}</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={3} disabled={submitting} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-2">
              <FormLabel>{t("marketplace.imageUpload")}</FormLabel>
              <div className="flex flex-wrap gap-2">
                {previews.map((src, i) => (
                  <div
                    key={src}
                    className="relative h-20 w-20 overflow-hidden rounded-xl border border-krishi-mist dark:border-krishi-dark-border"
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      className="object-cover"
                      unoptimized
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      disabled={submitting}
                      className="absolute right-1 top-1 rounded-full bg-krishi-ink/70 p-0.5 text-white"
                      aria-label={t("marketplace.removeImage")}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                {previews.length < MAX_IMAGES && (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={submitting}
                    className="flex h-20 w-20 items-center justify-center rounded-xl border-2 border-dashed border-krishi-mist transition-colors hover:border-krishi-leaf/50 dark:border-krishi-dark-border"
                    aria-label={t("marketplace.uploadImage")}
                  >
                    <ImagePlus className="h-6 w-6 text-krishi-leaf" />
                  </button>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={handleImageSelect}
                aria-label={t("marketplace.uploadImage")}
              />
              <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {t("marketplace.maxImages")}
              </p>
            </div>

            <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="secondary"
                size="lg"
                disabled={submitting}
                onClick={() => onOpenChange(false)}
              >
                {t("common.cancel")}
              </Button>
              <Button type="submit" size="lg" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                    {t("common.loading")}
                  </>
                ) : (
                  t("marketplace.publish")
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
