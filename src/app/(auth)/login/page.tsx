"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Phone } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthFooterLink } from "@/components/auth/AuthFooterLink";
import { AuthFormHeader } from "@/components/auth/AuthFormHeader";
import { AuthInputField } from "@/components/auth/AuthInputField";
import { AuthTrustBadges } from "@/components/auth/AuthTrustBadges";
import {
  AuthDivider,
  AuthSplitLayout,
} from "@/components/auth/AuthSplitLayout";
import {
  AuthSubmitButton,
  GoogleAuthButton,
} from "@/components/auth/GoogleAuthButton";
import {
  LoginStatusMessage,
  type LoginBlockedView,
} from "@/components/auth/LoginStatusMessage";
import { PasswordInput } from "@/components/auth/PasswordInput";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  authenticateAndResolveLogin,
  loginErrorTranslationKey,
} from "@/lib/auth/login";
import {
  createLoginSchema,
  type LoginFormValues,
} from "@/lib/auth-schemas";
import { useLanguage } from "@/hooks/useLanguage";

export default function LoginPage() {
  const router = useRouter();
  const { t, lang } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [blockedView, setBlockedView] = useState<LoginBlockedView | null>(null);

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

  async function onSubmit(values: LoginFormValues) {
    setLoading(true);
    setBlockedView(null);

    try {
      const result = await authenticateAndResolveLogin(
        values.identifier,
        values.password
      );

      if (!result.success) {
        toast.error(t(loginErrorTranslationKey(result.error)));
        return;
      }

      const outcome = result.outcome;

      if (outcome.kind === "pending_officer") {
        setBlockedView("pending_officer");
        return;
      }
      if (outcome.kind === "suspended") {
        setBlockedView("suspended");
        return;
      }
      if (outcome.kind === "rejected") {
        setBlockedView("rejected");
        return;
      }

      toast.success(t("auth.toastLoginSuccess"));
      const next =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("next")
          : null;
      const destination =
        next && next.startsWith("/") && !next.startsWith("//")
          ? next
          : outcome.href;
      router.push(destination);
    } catch {
      toast.error(t("auth.toastError"));
    } finally {
      setLoading(false);
    }
  }

  function handleGoogle() {
    toast.info(t("auth.toastGoogleSoon"));
  }

  function handleBackToLogin() {
    setBlockedView(null);
    form.reset();
  }

  return (
    <AuthSplitLayout variant="login">
      <div className="mx-auto w-full max-w-md">
        {blockedView ? (
          <LoginStatusMessage view={blockedView} onBack={handleBackToLogin} />
        ) : (
          <AuthCard>
            <AuthFormHeader
              title={t("auth.loginHeading")}
              subtitle={t("auth.loginSubtitle")}
            />

            <AuthTrustBadges />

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

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center justify-between gap-2">
                        <FormLabel>{t("auth.password")}</FormLabel>
                        <Link
                          href="/forgot-password"
                          className="text-sm font-medium text-krishi-leaf underline-offset-4 transition-colors hover:text-krishi-canopy hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf rounded"
                        >
                          {t("auth.forgotPassword")}
                        </Link>
                      </div>
                      <FormControl>
                        <PasswordInput
                          withIcon
                          autoComplete="current-password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <AuthSubmitButton
                  loading={loading}
                  label={t("auth.loginButton")}
                  loadingLabel={t("auth.loggingIn")}
                />
              </form>
            </Form>

            <AuthDivider />

            <GoogleAuthButton onClick={handleGoogle} disabled={loading} />

            <AuthFooterLink
              prompt={t("auth.noAccount")}
              linkLabel={t("auth.registerLink")}
              href="/register"
            />
          </AuthCard>
        )}
      </div>
    </AuthSplitLayout>
  );
}
