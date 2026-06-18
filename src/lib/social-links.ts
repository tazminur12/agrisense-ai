import type { TranslationKey } from "@/lib/translations";

export const maintenanceSocialLinks: {
  href: string;
  labelKey: TranslationKey;
  network: "facebook" | "tiktok";
}[] = [
  {
    href: "https://facebook.com",
    labelKey: "footer.facebook",
    network: "facebook",
  },
  {
    href: "https://tiktok.com",
    labelKey: "footer.tiktok",
    network: "tiktok",
  },
];
