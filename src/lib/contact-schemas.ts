import { z } from "zod";
import type { TranslationKey } from "@/lib/translations";

type TranslateFn = (key: TranslationKey) => string;

export function createContactSchema(t: TranslateFn) {
  return z.object({
    name: z.string().min(1, t("contactPage.errorNameRequired")).min(2, t("contactPage.errorNameMin")),
    email: z
      .string()
      .min(1, t("contactPage.errorEmailRequired"))
      .email(t("contactPage.errorEmailInvalid")),
    subject: z
      .string()
      .min(1, t("contactPage.errorSubjectRequired"))
      .min(3, t("contactPage.errorSubjectMin")),
    message: z
      .string()
      .min(1, t("contactPage.errorMessageRequired"))
      .min(10, t("contactPage.errorMessageMin")),
  });
}

export type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>;
