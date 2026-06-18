"use client";

import type { UseFormReturn } from "react-hook-form";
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
import { useLanguage } from "@/hooks/useLanguage";
import type { ContactFormValues } from "@/lib/contact-schemas";

interface ContactFormProps {
  form: UseFormReturn<ContactFormValues>;
  loading: boolean;
  onSubmit: (values: ContactFormValues) => Promise<void>;
}

export function ContactForm({ form, loading, onSubmit }: ContactFormProps) {
  const { t } = useLanguage();

  return (
    <div className="rounded-xl border border-krishi-mist bg-white p-6 dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-8">
      <h2 className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
        {t("contactPage.formTitle")}
      </h2>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-5">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("contactPage.nameLabel")}</FormLabel>
                <FormControl>
                  <Input autoComplete="name" {...field} />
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
                <FormLabel>{t("contactPage.emailLabel")}</FormLabel>
                <FormControl>
                  <Input type="email" autoComplete="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("contactPage.subjectLabel")}</FormLabel>
                <FormControl>
                  <Input {...field} />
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
                <FormLabel>{t("contactPage.messageLabel")}</FormLabel>
                <FormControl>
                  <Textarea rows={5} className="min-h-[140px] resize-y" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={loading}>
            {loading ? t("common.loading") : t("contactPage.sendButton")}
          </Button>
        </form>
      </Form>
    </div>
  );
}
