"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  AuthLogo,
  AuthSplitLayout,
} from "@/components/auth/AuthSplitLayout";
import { AuthSubmitButton } from "@/components/auth/GoogleAuthButton";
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
import { Input } from "@/components/ui/input";
import {
  createRegisterSchema,
  type RegisterFormValues,
} from "@/lib/auth-schemas";
import { useLanguage } from "@/hooks/useLanguage";
import type { UserRole } from "@/types";
import { writePendingOnboarding } from "@/lib/onboarding";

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
      await new Promise((resolve) => setTimeout(resolve, 1200));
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

  return (
    <AuthSplitLayout>
      <AuthLogo />

      <div className="mx-auto w-full max-w-md">
        <h1 className="text-2xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-3xl">
          {t("auth.registerHeading")}
        </h1>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="mt-8 space-y-5"
          >
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("auth.fullName")}</FormLabel>
                  <FormControl>
                    <Input autoComplete="name" {...field} />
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
                    <Input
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
                    <Input
                      type="email"
                      autoComplete="email"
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
                  <FormLabel>{t("auth.password")}</FormLabel>
                  <FormControl>
                    <PasswordInput autoComplete="new-password" {...field} />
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
                    <PasswordInput autoComplete="new-password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="role"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel>{t("auth.selectRole")}</FormLabel>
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
                  <div className="flex items-start gap-3">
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
                          className="font-medium text-krishi-leaf hover:underline"
                        >
                          {t("auth.termsLink")}
                        </Link>{" "}
                        &{" "}
                        <Link
                          href="/privacy"
                          className="font-medium text-krishi-leaf hover:underline"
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

            <AuthSubmitButton
              loading={loading}
              label={t("auth.registerButton")}
            />
          </form>
        </Form>

        <p className="mt-8 text-center text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
          {t("auth.hasAccount")}{" "}
          <Link
            href="/login"
            className="font-medium text-krishi-leaf hover:underline"
          >
            {t("auth.loginLink")}
          </Link>
        </p>
      </div>
    </AuthSplitLayout>
  );
}
