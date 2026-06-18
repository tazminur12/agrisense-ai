"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AuthLogo } from "@/components/auth/AuthSplitLayout";
import { AuthSubmitButton } from "@/components/auth/GoogleAuthButton";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  createForgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "@/lib/auth-schemas";
import { useLanguage } from "@/hooks/useLanguage";

export default function ForgotPasswordPage() {
  const { t, lang } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const schema = useMemo(() => createForgotPasswordSchema(t), [lang, t]);

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { identifier: "" },
  });

  useEffect(() => {
    if (form.formState.isSubmitted) {
      form.trigger();
    }
  }, [lang, form]);

  async function onSubmit(_values: ForgotPasswordFormValues) {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setSubmitted(true);
      toast.success(t("auth.toastResetSuccess"));
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="flex justify-center">
          <AuthLogo />
        </div>

        <Card className="mt-6">
          {submitted ? (
            <CardContent className="pt-8 pb-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-krishi-sprout/20 text-krishi-leaf">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {t("auth.resetSuccessTitle")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
                {t("auth.resetSuccessMessage")}
              </p>
              <Link
                href="/login"
                className="mt-6 inline-block text-sm font-medium text-krishi-leaf hover:underline"
              >
                {t("auth.loginLink")}
              </Link>
            </CardContent>
          ) : (
            <>
              <CardHeader>
                <CardTitle>{t("auth.forgotHeading")}</CardTitle>
                <CardDescription>{t("auth.forgotSubtitle")}</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-5"
                  >
                    <FormField
                      control={form.control}
                      name="identifier"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("auth.identifier")}</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="01XXXXXXXXX"
                              autoComplete="username"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <AuthSubmitButton
                      loading={loading}
                      label={t("auth.sendResetLink")}
                    />
                  </form>
                </Form>

                <p className="mt-6 text-center text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
                  <Link
                    href="/login"
                    className="font-medium text-krishi-leaf hover:underline"
                  >
                    {t("auth.loginLink")}
                  </Link>
                </p>
              </CardContent>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
