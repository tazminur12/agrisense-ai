import type { TranslationKey } from "@/lib/translations";
import type { LucideIcon } from "lucide-react";
import { Building2, Handshake, Landmark, Sprout } from "lucide-react";

export type PartnerCategory = "government" | "ngo" | "finance" | "agritech";

export type PartnerItem = {
  id: string;
  nameKey: TranslationKey;
  descKey: TranslationKey;
  initials: string;
  image: string;
  category: PartnerCategory;
  accent: string;
};

export const partnerCategories: {
  id: PartnerCategory;
  labelKey: TranslationKey;
  icon: LucideIcon;
}[] = [
  { id: "government", labelKey: "partnersPage.categoryGovernment", icon: Landmark },
  { id: "ngo", labelKey: "partnersPage.categoryNgo", icon: Handshake },
  { id: "finance", labelKey: "partnersPage.categoryFinance", icon: Building2 },
  { id: "agritech", labelKey: "partnersPage.categoryAgritech", icon: Sprout },
];

export const partners: PartnerItem[] = [
  {
    id: "dae",
    nameKey: "partnersPage.partnerDae",
    descKey: "partnersPage.partnerDaeDesc",
    initials: "DAE",
    image: "/partners/dae.png",
    category: "government",
    accent: "from-krishi-canopy to-krishi-leaf",
  },
  {
    id: "brri",
    nameKey: "partnersPage.partnerBrri",
    descKey: "partnersPage.partnerBrriDesc",
    initials: "BRRI",
    image: "/partners/brri.png",
    category: "government",
    accent: "from-krishi-leaf to-krishi-sprout",
  },
  {
    id: "brac",
    nameKey: "partnersPage.partnerBrac",
    descKey: "partnersPage.partnerBracDesc",
    initials: "BR",
    image: "/partners/brac.svg",
    category: "ngo",
    accent: "from-krishi-soil to-krishi-sun",
  },
  {
    id: "care",
    nameKey: "partnersPage.partnerCare",
    descKey: "partnersPage.partnerCareDesc",
    initials: "CR",
    image: "/partners/care.jpg",
    category: "ngo",
    accent: "from-krishi-canopy to-krishi-soil",
  },
  {
    id: "bkash",
    nameKey: "partnersPage.partnerBkash",
    descKey: "partnersPage.partnerBkashDesc",
    initials: "bK",
    image: "/partners/bkash.jpg",
    category: "finance",
    accent: "from-krishi-sun to-krishi-soil",
  },
  {
    id: "nagad",
    nameKey: "partnersPage.partnerNagad",
    descKey: "partnersPage.partnerNagadDesc",
    initials: "NG",
    image: "/partners/nagad.png",
    category: "finance",
    accent: "from-krishi-leaf to-krishi-canopy",
  },
  {
    id: "aci",
    nameKey: "partnersPage.partnerAci",
    descKey: "partnersPage.partnerAciDesc",
    initials: "ACI",
    image: "/partners/aci.jpg",
    category: "agritech",
    accent: "from-krishi-canopy to-krishi-sun",
  },
  {
    id: "syngenta",
    nameKey: "partnersPage.partnerSyngenta",
    descKey: "partnersPage.partnerSyngentaDesc",
    initials: "SG",
    image: "/partners/syngenta.png",
    category: "agritech",
    accent: "from-krishi-leaf to-krishi-sprout",
  },
];

export const partnerStats: {
  valueKey: TranslationKey;
  labelKey: TranslationKey;
}[] = [
  { valueKey: "partnersPage.statPartners", labelKey: "partnersPage.statPartnersLabel" },
  { valueKey: "partnersPage.statDistricts", labelKey: "partnersPage.statDistrictsLabel" },
  { valueKey: "partnersPage.statFarmers", labelKey: "partnersPage.statFarmersLabel" },
  { valueKey: "partnersPage.statPrograms", labelKey: "partnersPage.statProgramsLabel" },
];
