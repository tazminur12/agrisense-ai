import type { TranslationKey } from "@/lib/translations";
import {
  Clock,
  Handshake,
  Headphones,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";

export const contactInfo = {
  phone: "+880 1700-000000",
  phoneHref: "tel:+8801700000000",
  email: "contact@agrisense.ai",
  emailHref: "mailto:contact@agrisense.ai",
  addressKey: "contactPage.officeAddress" as TranslationKey,
  mapImage:
    "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80",
  mapAltKey: "contactPage.mapAlt" as TranslationKey,
};

export const contactTrustPills: TranslationKey[] = [
  "contactPage.trustPill1",
  "contactPage.trustPill2",
  "contactPage.trustPill3",
];

export const contactQuickHelp: {
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  href: string;
  ctaKey: TranslationKey;
}[] = [
  {
    icon: Headphones,
    titleKey: "contactPage.helpSupportTitle",
    descKey: "contactPage.helpSupportDesc",
    href: "tel:+8801700000000",
    ctaKey: "contactPage.helpSupportCta",
  },
  {
    icon: Mail,
    titleKey: "contactPage.helpSalesTitle",
    descKey: "contactPage.helpSalesDesc",
    href: "mailto:contact@agrisense.ai",
    ctaKey: "contactPage.helpSalesCta",
  },
  {
    icon: Handshake,
    titleKey: "contactPage.helpPartnerTitle",
    descKey: "contactPage.helpPartnerDesc",
    href: "mailto:partners@agrisense.ai",
    ctaKey: "contactPage.helpPartnerCta",
  },
];

export const contactStats: {
  icon: LucideIcon;
  valueKey: TranslationKey;
  labelKey: TranslationKey;
}[] = [
  {
    icon: Clock,
    valueKey: "contactPage.stat1Value",
    labelKey: "contactPage.stat1Label",
  },
  {
    icon: Headphones,
    valueKey: "contactPage.stat2Value",
    labelKey: "contactPage.stat2Label",
  },
  {
    icon: MapPin,
    valueKey: "contactPage.stat3Value",
    labelKey: "contactPage.stat3Label",
  },
];

export const contactFaqItems: {
  questionKey: TranslationKey;
  answerKey: TranslationKey;
}[] = [
  { questionKey: "contactPage.faq1Q", answerKey: "contactPage.faq1A" },
  { questionKey: "contactPage.faq2Q", answerKey: "contactPage.faq2A" },
  { questionKey: "contactPage.faq3Q", answerKey: "contactPage.faq3A" },
  { questionKey: "contactPage.faq4Q", answerKey: "contactPage.faq4A" },
];

export const contactInfoItems: {
  icon: LucideIcon;
  labelKey: TranslationKey;
  valueKey?: TranslationKey;
  href?: string;
  value?: string;
}[] = [
  {
    icon: Phone,
    labelKey: "contactPage.phoneLabel",
    value: contactInfo.phone,
    href: contactInfo.phoneHref,
  },
  {
    icon: Mail,
    labelKey: "contactPage.emailLabel",
    value: contactInfo.email,
    href: contactInfo.emailHref,
  },
  {
    icon: MapPin,
    labelKey: "contactPage.addressLabel",
    valueKey: contactInfo.addressKey,
  },
];
