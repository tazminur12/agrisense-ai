import type { TranslationKey } from "@/lib/translations";
import type { Language } from "@/types";
import type { LucideIcon } from "lucide-react";
import { Database, Eye, KeyRound, Lock, Server, ShieldCheck } from "lucide-react";

export const SECURITY_LAST_UPDATED = new Date("2026-07-01");

export type SecurityPillar = {
  id: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  icon: LucideIcon;
};

export const securityPillars: SecurityPillar[] = [
  {
    id: "encryption",
    titleKey: "securityPage.pillarEncryption",
    descKey: "securityPage.pillarEncryptionDesc",
    icon: Lock,
  },
  {
    id: "access",
    titleKey: "securityPage.pillarAccess",
    descKey: "securityPage.pillarAccessDesc",
    icon: KeyRound,
  },
  {
    id: "residency",
    titleKey: "securityPage.pillarResidency",
    descKey: "securityPage.pillarResidencyDesc",
    icon: Database,
  },
  {
    id: "monitoring",
    titleKey: "securityPage.pillarMonitoring",
    descKey: "securityPage.pillarMonitoringDesc",
    icon: Eye,
  },
  {
    id: "infrastructure",
    titleKey: "securityPage.pillarInfrastructure",
    descKey: "securityPage.pillarInfrastructureDesc",
    icon: Server,
  },
  {
    id: "compliance",
    titleKey: "securityPage.pillarCompliance",
    descKey: "securityPage.pillarComplianceDesc",
    icon: ShieldCheck,
  },
];

export type LegalSectionMeta = {
  id: string;
  titleKey: TranslationKey;
};

export const securitySectionMeta: LegalSectionMeta[] = [
  { id: "data-protection", titleKey: "securityPage.sectionDataProtection" },
  { id: "authentication", titleKey: "securityPage.sectionAuthentication" },
  { id: "ai-images", titleKey: "securityPage.sectionAiImages" },
  { id: "incident-response", titleKey: "securityPage.sectionIncident" },
  { id: "your-controls", titleKey: "securityPage.sectionYourControls" },
];

export type LegalSectionBody = {
  id: string;
  paragraphs: string[];
};

const securityBodies: Record<Language, LegalSectionBody[]> = {
  bn: [
    {
      id: "data-protection",
      paragraphs: [
        "সকল ডেটা ট্রানজিটে TLS ১.২+ এনক্রিপশনে সুরক্ষিত থাকে। স্টোরেজে সংবেদনশীল তথ্য এনক্রিপ্টেড রাখা হয়।",
        "প্রোডাকশন ডেটাবেসে নিয়মিত ব্যাকআপ ও পয়েন্ট-ইন-টাইম রিকভারি প্রক্রিয়া রয়েছে।",
        "কর্মচারী ও ঠিকাদারদের ন্যূনতম প্রয়োজনীয় অ্যাক্সেস (least privilege) নীতি অনুসরণ করা হয়।",
      ],
    },
    {
      id: "authentication",
      paragraphs: [
        "ব্যবহারকারী অ্যাকাউন্ট Supabase Auth দিয়ে পরিচালিত হয় — নিরাপদ পাসওয়ার্ড হ্যাশিং ও সেশন ম্যানেজমেন্ট।",
        "অ্যাডমিন ও অফিসার প্যানেলে ভূমিকা-ভিত্তিক অ্যাক্সেস কন্ট্রোল (RBAC) প্রয়োগ করা হয়।",
        "সন্দেহজনক লগইন কার্যকলাপের জন্য মনিটরিং ও অ্যাকাউন্ট লকআউট নীতি রয়েছে।",
      ],
    },
    {
      id: "ai-images",
      paragraphs: [
        "রোগ নির্ণয়ের ছবি শুধুমাত্র বিশ্লেষণের জন্য প্রক্রিয়া করা হয় — তৃতীয় পক্ষের কাছে বিক্রি করা হয় না।",
        "এআই মডেল ট্রেনিংয়ে ব্যক্তিগত শনাক্তযোগ্য তথ্য ব্যবহার করা হয় না; সমষ্টিগত ও অজ্ঞাতনামা ডেটা ব্যবহার করা হতে পারে।",
        "আপনি যেকোনো সময় আপনার আপলোড করা ছবি মুছে ফেলার অনুরোধ করতে পারেন।",
      ],
    },
    {
      id: "incident-response",
      paragraphs: [
        "নিরাপত্তা ঘটনা সনাক্তকরণের জন্য লগ মনিটরিং ও অ্যালার্ট সিস্টেম রয়েছে।",
        "গুরুতর ঘটনায় প্রভাবিত ব্যবহারকারীদের যুক্তিসঙ্গত সময়ের মধ্যে জানানো হয়।",
        "প্রতি ত্রৈমাসিকে নিরাপত্তা পর্যালোচনা ও প্যাচ ম্যানেজমেন্ট করা হয়।",
      ],
    },
    {
      id: "your-controls",
      paragraphs: [
        "সেটিংস থেকে নোটিফিকেশন, ডেটা শেয়ারিং ও অ্যাকাউন্ট মুছে ফেলার অপশন পাবেন।",
        "NGO ও এন্টারপ্রাইজ পার্টনারদের জন্য আলাদা ডেটা প্রসেসিং চুক্তি (DPA) উপলব্ধ।",
        "নিরাপত্তা সংক্রান্ত প্রশ্নের জন্য security@agrisense.ai-এ যোগাযোগ করুন।",
      ],
    },
  ],
  en: [
    {
      id: "data-protection",
      paragraphs: [
        "All data is protected in transit with TLS 1.2+ encryption. Sensitive information is encrypted at rest.",
        "Production databases use regular backups and point-in-time recovery procedures.",
        "Employees and contractors follow least-privilege access policies.",
      ],
    },
    {
      id: "authentication",
      paragraphs: [
        "User accounts are managed via Supabase Auth — secure password hashing and session management.",
        "Admin and officer panels use role-based access control (RBAC).",
        "Monitoring and account lockout policies protect against suspicious login activity.",
      ],
    },
    {
      id: "ai-images",
      paragraphs: [
        "Disease detection images are processed only for analysis — never sold to third parties.",
        "Personally identifiable data is not used for AI model training; aggregated anonymized data may be used.",
        "You can request deletion of your uploaded images at any time.",
      ],
    },
    {
      id: "incident-response",
      paragraphs: [
        "Log monitoring and alerting systems detect security incidents.",
        "Affected users are notified within a reasonable timeframe for serious incidents.",
        "Security reviews and patch management are conducted quarterly.",
      ],
    },
    {
      id: "your-controls",
      paragraphs: [
        "Manage notifications, data sharing, and account deletion from Settings.",
        "Separate Data Processing Agreements (DPA) are available for NGO and enterprise partners.",
        "Contact security@agrisense.ai for security-related questions.",
      ],
    },
  ],
};

export function getSecurityBodies(lang: Language): LegalSectionBody[] {
  return securityBodies[lang];
}
