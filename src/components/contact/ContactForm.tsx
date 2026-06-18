"use client";

import type { UseFormReturn } from "react-hook-form";
import { Send } from "lucide-react";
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
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/useLanguage";
import type { ContactFormValues } from "@/lib/contact-schemas";

interface ContactFormProps {
  form: UseFormReturn<ContactFormValues>;
  loading: boolean;
  onSubmit: (values: ContactFormValues) => Promise<void>;
  className?: string;
}

const inputClassName =
  "h-11 rounded-xl border-krishi-mist bg-krishi-rice/50 text-base focus-visible:ring-krishi-leaf dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50";

export function ContactForm({ form, loading, onSubmit, className }: ContactFormProps) {
  const { t } = useLanguage();

  return (
    <div
      id="contact-form"
      className={cn(
        "scroll-mt-28 rounded-2xl border border-krishi-mist/80 bg-white p-6 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-8",
        className
      )}
    >
      <span className="inline-flex items-center rounded-full border border-krishi-leaf/20 bg-krishi-leaf/8 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-krishi-leaf dark:border-krishi-sprout/25 dark:bg-krishi-sprout/10 dark:text-krishi-sprout">
        {t("contactPage.formBadge")}
      </span>
      <h2 className="mt-4 text-2xl font-bold text-krishi-ink dark:text-krishi-dark-text">
        {t("contactPage.formTitle")}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
        {t("contactPage.formSubtitle")}
      </p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-8 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold">
                    {t("contactPage.nameLabel")}
                  </FormLabel>
                  <FormControl>
                    <Input autoComplete="name" className={inputClassName} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-semibold">
                    {t("contactPage.emailLabel")}
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      autoComplete="email"
                      className={inputClassName}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-semibold">
                  {t("contactPage.subjectLabel")}
                </FormLabel>
                <FormControl>
                  <Input className={inputClassName} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-semibold">
                  {t("contactPage.messageLabel")}
                </FormLabel>
                <FormControl>
                  <Textarea
                    rows={5}
                    className="min-h-[160px] resize-y rounded-xl border-krishi-mist bg-krishi-rice/50 text-base focus-visible:ring-krishi-leaf dark:border-krishi-dark-border dark:bg-krishi-dark-bg/50"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            size="lg"
            className="h-12 w-full gap-2 bg-krishi-canopy shadow-md hover:bg-krishi-leaf sm:w-auto"
            disabled={loading}
          >
            {loading ? (
              t("common.loading")
            ) : (
              <>
                <Send className="h-4 w-4" />
                {t("contactPage.sendButton")}
              </>
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
