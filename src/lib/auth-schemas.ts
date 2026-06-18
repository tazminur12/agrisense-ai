import { z } from "zod";
import type { TranslationKey } from "@/lib/translations";
import type { UserRole } from "@/types";

type TranslateFn = (key: TranslationKey) => string;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^01[3-9]\d{8}$/;

function isEmail(value: string) {
  return EMAIL_REGEX.test(value);
}

function isPhone(value: string) {
  return PHONE_REGEX.test(value);
}

export function createLoginSchema(t: TranslateFn) {
  return z.object({
    identifier: z
      .string()
      .min(1, t("auth.errorIdentifierRequired"))
      .refine((val) => isEmail(val) || isPhone(val), {
        message: t("auth.errorIdentifierInvalid"),
      }),
    password: z
      .string()
      .min(1, t("auth.errorPasswordRequired"))
      .min(6, t("auth.errorPasswordMin")),
  });
}

export type LoginFormValues = z.infer<ReturnType<typeof createLoginSchema>>;

export function createRegisterSchema(t: TranslateFn) {
  return z
    .object({
      fullName: z
        .string()
        .min(1, t("auth.errorFullNameRequired"))
        .min(2, t("auth.errorFullNameMin")),
      phone: z
        .string()
        .min(1, t("auth.errorPhoneRequired"))
        .regex(PHONE_REGEX, t("auth.errorPhoneInvalid")),
      email: z
        .string()
        .min(1, t("auth.errorEmailRequired"))
        .email(t("auth.errorEmailInvalid")),
      password: z
        .string()
        .min(1, t("auth.errorPasswordRequired"))
        .min(6, t("auth.errorPasswordMin")),
      confirmPassword: z.string().min(1, t("auth.errorConfirmRequired")),
      role: z.enum(["farmer", "farm_owner", "buyer", "expert"], {
        message: t("auth.errorRoleRequired"),
      }),
      agreeTerms: z.boolean().refine((val) => val === true, {
        message: t("auth.errorTermsRequired"),
      }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("auth.errorPasswordMismatch"),
      path: ["confirmPassword"],
    });
}

export type RegisterFormValues = z.infer<
  ReturnType<typeof createRegisterSchema>
>;

export function createForgotPasswordSchema(t: TranslateFn) {
  return z.object({
    identifier: z
      .string()
      .min(1, t("auth.errorIdentifierRequired"))
      .refine((val) => isEmail(val) || isPhone(val), {
        message: t("auth.errorIdentifierInvalid"),
      }),
  });
}

export type ForgotPasswordFormValues = z.infer<
  ReturnType<typeof createForgotPasswordSchema>
>;

export const userRoles: UserRole[] = [
  "farmer",
  "farm_owner",
  "buyer",
  "expert",
];

export const roleTranslationKeys: Record<
  UserRole,
  TranslationKey
> = {
  farmer: "auth.roleFarmer",
  farm_owner: "auth.roleFarmOwner",
  buyer: "auth.roleBuyer",
  expert: "auth.roleExpert",
};
