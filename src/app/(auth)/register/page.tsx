"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Phone, User } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthFooterLink } from "@/components/auth/AuthFooterLink";
import { AuthFormHeader } from "@/components/auth/AuthFormHeader";
import { AuthInputField } from "@/components/auth/AuthInputField";
import { AuthSection } from "@/components/auth/AuthSection";
import {
  AuthDivider,
  AuthSplitLayout,
} from "@/components/auth/AuthSplitLayout";
import {
  AuthSubmitButton,
  GoogleAuthButton,
} from "@/components/auth/GoogleAuthButton";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { RoleSelector } from "@/components/auth/RoleSelector";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  createRegisterSchema,
  type RegisterFormValues,
} from "@/lib/auth-schemas";
import { useLanguage } from "@/hooks/useLanguage";
import type { UserRole } from "@/types";
import { writePendingOnboarding } from "@/lib/onboarding";
import {
  registerAccount,
  registerErrorTranslationKey,
} from "@/lib/auth/register";

export default function RegisterPage() {
  const router = useRouter();
  const { t, lang } = useLanguage();
  const [loading, setLoading] = useState(false);

  const schema = useMemo(() => createRegisterSchema(t), [lang, t]);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: undefined as unknown as RegisterFormValues["role"],
      agreeTerms: false,
    },
  });

  useEffect(() => {
    if (form.formState.isSubmitted) {
      form.trigger();
    }
  }, [lang, form]);

  async function onSubmit(values: RegisterFormValues) {
    setLoading(true);
    try {
      const result = await registerAccount({
        fullName: values.fullName,
        phone: values.phone,
        email: values.email,
        password: values.password,
        role: values.role,
      });

      if (!result.success) {
        toast.error(t(registerErrorTranslationKey(result.error)));
        return;
      }

      writePendingOnboarding({
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        role: values.role,
      });
      toast.success(t("auth.toastRegisterSuccess"));
      router.push("/onboarding");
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
    <AuthSplitLayout variant="register">
      <div className="mx-auto w-full max-w-lg">
        <AuthCard>
          <AuthFormHeader
            title={t("auth.registerHeading")}
            subtitle={t("auth.registerSubtitle")}
          />

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-6"
            >
              <AuthSection title={t("auth.sectionPersonal")}>
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("auth.fullName")}</FormLabel>
                      <FormControl>
                        <AuthInputField
                          icon={User}
                          autoComplete="name"
                          {...field}
                        />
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
                      <FormLabel>{t("auth.phone")}</FormLabel>
                      <FormControl>
                        <AuthInputField
                          icon={Phone}
                          placeholder="01XXXXXXXXX"
                          autoComplete="tel"
                          inputMode="numeric"
                          {...field}
                        />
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
                      <FormLabel>{t("auth.email")}</FormLabel>
                      <FormControl>
                        <AuthInputField
                          icon={Mail}
                          type="email"
                          autoComplete="email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </AuthSection>

              <AuthSection title={t("auth.sectionAccount")}>
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("auth.password")}</FormLabel>
                      <FormControl>
                        <PasswordInput
                          withIcon
                          autoComplete="new-password"
                          {...field}
                        />
                      </FormControl>
                      <p className="text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
                        {t("auth.passwordHint")}
                      </p>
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
                        <PasswordInput
                          withIcon
                          autoComplete="new-password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </AuthSection>

              <AuthSection title={t("auth.sectionRole")}>
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field, fieldState }) => (
                    <FormItem>
                      <FormLabel className="sr-only">
                        {t("auth.selectRole")}
                      </FormLabel>
                      <FormControl>
                        <RoleSelector
                          value={field.value}
                          onChange={(role: UserRole) => field.onChange(role)}
                          error={!!fieldState.error}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="agreeTerms"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-start gap-3 rounded-xl border border-krishi-mist/80 bg-krishi-mist/20 p-3.5 dark:border-krishi-dark-border dark:bg-krishi-dark-border/20">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="mt-0.5"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sm font-normal text-krishi-ink/80 dark:text-krishi-dark-text/80">
                            {t("auth.agreeTerms")}{" "}
                            <Link
                              href="/terms"
                              className="font-medium text-krishi-leaf underline-offset-4 hover:underline"
                            >
                              {t("auth.termsLink")}
                            </Link>{" "}
                            &{" "}
                            <Link
                              href="/privacy"
                              className="font-medium text-krishi-leaf underline-offset-4 hover:underline"
                            >
                              {t("auth.privacyLink")}
                            </Link>
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </div>
                    </FormItem>
                  )}
                />
              </AuthSection>

              <AuthSubmitButton
                loading={loading}
                label={t("auth.registerButton")}
                loadingLabel={t("auth.registering")}
              />
            </form>
          </Form>

          <AuthDivider />

          <GoogleAuthButton onClick={handleGoogle} disabled={loading} />

          <AuthFooterLink
            prompt={t("auth.hasAccount")}
            linkLabel={t("auth.loginLink")}
            href="/login"
          />
        </AuthCard>
      </div>
    </AuthSplitLayout>
  );
}
