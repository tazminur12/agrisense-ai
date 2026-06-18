"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  AuthDivider,
  AuthLogo,
  AuthSplitLayout,
} from "@/components/auth/AuthSplitLayout";
import {
  AuthSubmitButton,
  GoogleAuthButton,
} from "@/components/auth/GoogleAuthButton";
import { PasswordInput } from "@/components/auth/PasswordInput";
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
  createLoginSchema,
  type LoginFormValues,
} from "@/lib/auth-schemas";
import { useLanguage } from "@/hooks/useLanguage";

export default function LoginPage() {
  const { t, lang } = useLanguage();
  const [loading, setLoading] = useState(false);

  const schema = useMemo(() => createLoginSchema(t), [lang, t]);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { identifier: "", password: "" },
  });

  useEffect(() => {
    if (form.formState.isSubmitted) {
      form.trigger();
    }
  }, [lang, form]);

  async function onSubmit(_values: LoginFormValues) {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      toast.success(t("auth.toastLoginSuccess"));
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setLoading(false);
    }
  }

  function handleGoogle() {
    toast.info(t("auth.toastGoogleSoon"));
  }

  return (
    <AuthSplitLayout>
      <AuthLogo />

      <div className="mx-auto w-full max-w-md">
        <h1 className="text-2xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-3xl">
          {t("auth.loginHeading")}
        </h1>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="mt-8 space-y-5"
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

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center justify-between">
                    <FormLabel>{t("auth.password")}</FormLabel>
                    <Link
                      href="/forgot-password"
                      className="text-sm font-medium text-krishi-leaf hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf rounded"
                    >
                      {t("auth.forgotPassword")}
                    </Link>
                  </div>
                  <FormControl>
                    <PasswordInput autoComplete="current-password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <AuthSubmitButton
              loading={loading}
              label={t("auth.loginButton")}
            />
          </form>
        </Form>

        <AuthDivider />

        <GoogleAuthButton onClick={handleGoogle} disabled={loading} />

        <p className="mt-8 text-center text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {t("auth.noAccount")}{" "}
          <Link
            href="/register"
            className="font-medium text-krishi-leaf hover:underline"
          >
            {t("auth.registerLink")}
          </Link>
        </p>
      </div>
    </AuthSplitLayout>
  );
}
