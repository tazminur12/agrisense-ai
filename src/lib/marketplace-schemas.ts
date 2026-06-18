import { z } from "zod";
import type { TranslationKey } from "@/lib/translations";

type TranslateFn = (key: TranslationKey) => string;

export function createListingSchema(t: TranslateFn) {
  return z.object({
    nameBn: z.string().min(1, t("marketplace.errorNameRequired")),
    nameEn: z.string().min(1, t("marketplace.errorNameRequired")),
    category: z.enum(["vegetables", "fruits", "grains", "dairy"]),
    quantity: z
      .number({ error: t("marketplace.errorQuantityRequired") })
      .positive(t("marketplace.errorQuantityPositive")),
    unitBn: z.string().min(1, t("marketplace.errorUnitRequired")),
    unitEn: z.string().min(1, t("marketplace.errorUnitRequired")),
    pricePerUnit: z
      .number({ error: t("marketplace.errorPriceRequired") })
      .positive(t("marketplace.errorPricePositive")),
    descriptionBn: z.string().min(1, t("marketplace.errorDescriptionRequired")),
    descriptionEn: z.string().min(1, t("marketplace.errorDescriptionRequired")),
  });
}

export type ListingFormValues = z.infer<ReturnType<typeof createListingSchema>>;

export function createBuyerRequestSchema(t: TranslateFn) {
  return z.object({
    buyerName: z.string().min(1, t("marketplace.errorBuyerNameRequired")),
    quantityWanted: z
      .number({ error: t("marketplace.errorQuantityRequired") })
      .positive(t("marketplace.errorQuantityPositive")),
    message: z.string().min(1, t("marketplace.errorMessageRequired")),
    contactPhone: z
      .string()
      .min(1, t("marketplace.errorPhoneRequired"))
      .regex(/^01[3-9]\d{8}$/, t("marketplace.errorPhoneInvalid")),
    contactEmail: z
      .string()
      .optional()
      .refine(
        (val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
        t("marketplace.errorEmailInvalid")
      ),
  });
}

export type BuyerRequestFormValues = z.infer<
  ReturnType<typeof createBuyerRequestSchema>
>;
