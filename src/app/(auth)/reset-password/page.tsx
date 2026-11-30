"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Lock } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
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
import { useLanguage } from "@/hooks/useLanguage";
import { resetPasswordWithToken } from "@/lib/auth/forgot-password";

function ResetPasswordForm() {
  const { t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token")?.trim() ?? "";

  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const schema = useMemo(
    () =>
      z.object({
        password: z.string().min(6, t("auth.errorPasswordMin")),
        confirmPassword: z.string().min(6, t("auth.errorPasswordMin")),
      }).refine((data) => data.password === data.confirmPassword, {
        message: t("auth.errorPasswordMin"),
        path: ["confirmPassword"],
      }),
    [t]
  );

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  async function onSubmit(values: z.infer<typeof schema>) {
    if (!token) {
      toast.error(t("auth.resetPasswordInvalidToken"));
      return;
    }

    setLoading(true);
    try {
      const result = await resetPasswordWithToken(token, values.password);
      if (!result.success) {
        toast.error(
          result.error === "invalid_token"
            ? t("auth.resetPasswordInvalidToken")
            : t("auth.toastError")
        );
        return;
      }
      setDone(true);
      toast.success(t("auth.toastPasswordUpdated"));
      setTimeout(() => router.push("/login"), 1500);
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setLoading(false);
    }
  }

  if (!token) {
    return (
      <div className="py-4 text-center">
        <p className="text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {t("auth.resetPasswordInvalidToken")}
        </p>
        <Link
          href="/forgot-password"
          className="mt-4 inline-block text-sm font-semibold text-krishi-leaf underline-offset-4 hover:underline"
        >
          {t("auth.forgotHeading")}
        </Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="py-4 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-krishi-sprout/20 text-krishi-leaf">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h2 className="text-xl font-semibold text-krishi-ink dark:text-krishi-dark-text">
          {t("auth.resetPasswordDoneTitle")}
        </h2>
        <p className="mt-3 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {t("auth.resetPasswordDoneMessage")}
        </p>
        <Link
          href="/login"
          className="mt-6 inline-block text-sm font-semibold text-krishi-leaf underline-offset-4 hover:underline"
        >
          {t("auth.loginLink")}
        </Link>
      </div>
    );
  }

  return (
    <>
      <AuthFormHeader
        title={t("auth.resetPasswordHeading")}
        subtitle={t("auth.resetPasswordSubtitle")}
      />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-5">
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("auth.password")}</FormLabel>
                <FormControl>
                  <AuthInputField
                    icon={Lock}
                    type="password"
                    autoComplete="new-password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("auth.confirmPassword")}</FormLabel>
                <FormControl>
                  <AuthInputField
                    icon={Lock}
                    type="password"
                    autoComplete="new-password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <AuthSubmitButton
            loading={loading}
            label={t("auth.resetPasswordSubmit")}
            loadingLabel={t("auth.resetPasswordUpdating")}
          />
        </form>
      </Form>
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <AuthSplitLayout variant="forgot">
      <div className="mx-auto w-full max-w-md">
        <AuthCard>
          <Suspense fallback={<div className="py-8 text-center text-sm">…</div>}>
            <ResetPasswordForm />
          </Suspense>
        </AuthCard>
      </div>
    </AuthSplitLayout>
  );
}
