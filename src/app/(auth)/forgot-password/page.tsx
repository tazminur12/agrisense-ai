"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthFormHeader } from "@/components/auth/AuthFormHeader";
import { AuthInputField } from "@/components/auth/AuthInputField";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { AuthSubmitButton } from "@/components/auth/GoogleAuthButton";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  createForgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "@/lib/auth-schemas";
import { useLanguage } from "@/hooks/useLanguage";
import { requestPasswordReset } from "@/lib/auth/forgot-password";

export default function ForgotPasswordPage() {
  const { t, lang } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [resetPath, setResetPath] = useState<string | null>(null);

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

  async function onSubmit(values: ForgotPasswordFormValues) {
    setLoading(true);
    try {
      const result = await requestPasswordReset(values.identifier);

      if (!result.success) {
        toast.error(t("auth.toastError"));
        return;
      }

      setResetPath(result.resetPath ?? null);
      setSubmitted(true);
      toast.success(t("auth.toastResetSuccess"));
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthSplitLayout variant="forgot">
      <div className="mx-auto w-full max-w-md">
        <AuthCard>
          {submitted ? (
            <div className="py-4 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-krishi-sprout/20 text-krishi-leaf">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h2 className="text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text">
                {t("auth.resetSuccessTitle")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
                {t("auth.resetSuccessMessage")}
              </p>
              {resetPath ? (
                <Link
                  href={resetPath}
                  className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-krishi-canopy px-5 text-sm font-semibold text-white hover:bg-krishi-leaf"
                >
                  {t("auth.resetContinueButton")}
                </Link>
              ) : null}
              <Link
                href="/login"
                className="mt-6 block text-sm font-semibold text-krishi-leaf underline-offset-4 hover:underline"
              >
                {t("auth.loginLink")}
              </Link>
            </div>
          ) : (
            <>
              <AuthFormHeader
                title={t("auth.forgotHeading")}
                subtitle={t("auth.forgotSubtitle")}
              />

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="mt-6 space-y-5"
                >
                  <FormField
                    control={form.control}
                    name="identifier"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t("auth.identifier")}</FormLabel>
                        <FormControl>
                          <AuthInputField
                            icon={Phone}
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
                    loadingLabel={t("auth.sendingReset")}
                  />
                </form>
              </Form>

              <p className="mt-6 text-center text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
                <Link
                  href="/login"
                  className="font-semibold text-krishi-leaf underline-offset-4 hover:underline"
                >
                  {t("auth.backToLogin")}
                </Link>
              </p>
            </>
          )}
        </AuthCard>
      </div>
    </AuthSplitLayout>
  );
}
