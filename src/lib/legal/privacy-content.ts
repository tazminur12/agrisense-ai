import type { TranslationKey } from "@/lib/translations";
import type { Language } from "@/types";

export const PRIVACY_LAST_UPDATED = new Date("2026-06-01");

export type LegalSectionMeta = {
  id: string;
  titleKey: TranslationKey;
};

export const privacySectionMeta: LegalSectionMeta[] = [
  { id: "what-we-collect", titleKey: "privacyPage.sectionCollect" },
  { id: "how-we-use-it", titleKey: "privacyPage.sectionUse" },
  { id: "location-data", titleKey: "privacyPage.sectionLocation" },
  { id: "third-party-services", titleKey: "privacyPage.sectionThirdParty" },
  { id: "data-retention", titleKey: "privacyPage.sectionRetention" },
  { id: "user-rights", titleKey: "privacyPage.sectionRights" },
  { id: "cookies", titleKey: "privacyPage.sectionCookies" },
  { id: "contact-privacy", titleKey: "privacyPage.sectionContact" },
];

export type LegalSectionBody = {
  id: string;
  paragraphs: string[];
};

const privacyBodies: Record<Language, LegalSectionBody[]> = {
  bn: [
    {
      id: "what-we-collect",
      paragraphs: [
        "অ্যাকাউন্ট তথ্য: নাম, ইমেইল, ফোন নম্বর, ভূমিকা (কৃষক/ক্রেতা ইত্যাদি) এবং অনবোর্ডিংয়ে দেওয়া খামার বিবরণ।",
        "ব্যবহারের ডেটা: রোগ নির্ণয়ের ছবি, চ্যাট বার্তা, খামার লগ, বাজার তালিকা, সেটিংস ও ডিভাইসের সাধারণ তথ্য (ব্রাউজার ধরন, অ্যাপ সংস্করণ)।",
        "অবস্থান ডেটা: আবহাওয়া ও স্থানীয় সেবার জন্য GPS বা ম্যানুয়ালি দেওয়া ঠিকানা।",
        "পেমেন্ট ডেটা: সাবস্ক্রিপশন থাকলে বিলিং স্ট্যাটাস; সম্পূর্ণ কার্ড নম্বর আমরা সংরক্ষণ করি না।",
      ],
    },
    {
      id: "how-we-use-it",
      paragraphs: [
        "সেবা প্রদান, অ্যাকাউন্ট পরিচালনা ও গ্রাহক সহায়তার জন্য ডেটা ব্যবহার করি।",
        "রোগ শনাক্তকরণ, আবহাওয়া পূর্বাভাস, ফসল পরিকল্পনা ও এআই সহকারীর উত্তর তৈরি করতে প্রাসঙ্গিক ডেটা প্রক্রিয়া করি।",
        "নিরাপত্তা, জালিয়াতি প্রতিরোধ, ব্যবহার বিশ্লেষণ ও পণ্য উন্নতির জন্য সমষ্টিগত/অজ্ঞাতনামা ডেটা ব্যবহার করা হতে পারে।",
        "আইনি বাধ্যবাধকতা পূরণ বা বৈধ আগ্রহের ভিত্তিতে প্রকাশ করা হতে পারে।",
      ],
    },
    {
      id: "location-data",
      paragraphs: [
        "আবহাওয়া মডিউল সঠিক পূর্বাভাসের জন্য আপনার অবস্থান চায়। আপনি অনুমতি দিতে পারেন বা ম্যানুয়ালি এলাকা নির্বাচন করতে পারেন।",
        "অবস্থান ডেটা শুধুমাত্র আবহাওয়া, স্থানীয় সতর্কতা ও সংশ্লিষ্ট কৃষি পরামর্শের জন্য ব্যবহৃত হয় — তৃতীয় পক্ষের কাছে বিক্রি করা হয় না।",
        "ডিভাইস সেটিংস থেকে যেকোনো সময় অবস্থান অনুমতি প্রত্যাহার করতে পারেন; কিছু ফিচার সীমিত হতে পারে।",
      ],
    },
    {
      id: "third-party-services",
      paragraphs: [
        "Google Gemini (বা সমতুল্য এআই): রোগ নির্ণয়ের ছবি ও চ্যাট প্রসঙ্গ প্রক্রিয়ার জন্য। তাদের গোপনীয়তা নীতি প্রযোজ্য।",
        "OpenWeather (বা সমতুল্য): আবহাওয়া ডেটার জন্য অবস্থান বা স্থানাঙ্ক পাঠানো হতে পারে।",
        "Supabase: অথেন্টিকেশন, ডাটাবেস ও ফাইল স্টোরেজ।",
        "পেমেন্ট প্রসেসর: সাবস্ক্রিপশন লেনদেনের জন্য — শুধুমাত্র প্রয়োজনীয় বিলিং তথ্য শেয়ার করা হয়।",
        "আমরা তৃতীয় পক্ষকে আপনার ডেটা বিক্রি করি না। সেবা প্রদানকারীরা চুক্তির অধীনে ডেটা সুরক্ষার বাধ্য।",
      ],
    },
    {
      id: "data-retention",
      paragraphs: [
        "অ্যাকাউন্ট সক্রিয় থাকা পর্যন্ত প্রোফাইল ও খামার ডেটা সংরক্ষিত থাকে। অ্যাকাউন্ট বাতিলের পর যুক্তিসঙ্গত সময়ের মধ্যে মুছে ফেলা বা অজ্ঞাতনামা করা হয়।",
        "রোগ নির্ণয়ের ছবি ও ইতিহাস আপনার অ্যাকাউন্টে দেখানোর জন্য সংরক্ষিত থাকে; সেটিংস থেকে মুছে ফেলার অনুরোধ করতে পারেন।",
        "আইনি, নিরাপত্তা বা বিরোধ নিষ্পত্তির জন্য কিছু লগ সীমিত সময় সংরক্ষিত থাকতে পারে।",
      ],
    },
    {
      id: "user-rights",
      paragraphs: [
        "আপনার ডেটা দেখতে, সংশোধন করতে ও কিছু ক্ষেত্রে মুছে ফেলতে অনুরোধ করতে পারেন — সেটিংস বা support@agrisense.ai-এ যোগাযোগ করে।",
        "মার্কেটিং যোগাযোগ থেকে অপ্ট-আউট করতে পারেন।",
        "বাংলাদেশ ও প্রযোজ্য আইন অনুযায়ী অভিযোগ দায়েরের অধিকার আপনার আছে।",
        "অনুরোধের পর যুক্তিসঙ্গত সময়ের মধ্যে সাড়া দেওয়ার চেষ্টা করি।",
      ],
    },
    {
      id: "cookies",
      paragraphs: [
        "ওয়েবসাইটে সেশন, ভাষা পছন্দ (localStorage) ও থিম সেটিংস সংরক্ষণের জন্য কুকি বা স্থানীয় স্টোরেজ ব্যবহার করি।",
        "অ্যাকাউন্ট লগইনের জন্য প্রয়োজনীয় কুকি ব্যবহৃত হয়। বিশ্লেষণ কুকি সীমিতভাবে ব্যবহার করা হতে পারে — আপনি ব্রাউজার সেটিংস থেকে নিয়ন্ত্রণ করতে পারেন।",
        "কুকি নিষ্ক্রিয় করলে কিছু ফিচার সঠিকভাবে কাজ নাও করতে পারে।",
      ],
    },
    {
      id: "contact-privacy",
      paragraphs: [
        "গোপনীয়তা সংক্রান্ত প্রশ্ন, ডেটা অ্যাক্সেস বা মুছে ফেলার অনুরোধের জন্য privacy@agrisense.ai বা /contact পৃষ্ঠায় যোগাযোগ করুন।",
        "অনুরোধে আপনার অ্যাকাউন্ট ইমেইল ও অনুরোধের বিবরণ উল্লেখ করুন যাতে দ্রুত যাচাই করা যায়।",
        "নীতি হালনাগাদ হলে এই পৃষ্ঠায় তারিখ পরিবর্তন করা হবে।",
      ],
    },
  ],
  en: [
    {
      id: "what-we-collect",
      paragraphs: [
        "Account information: name, email, phone number, role (farmer/buyer, etc.), and farm details provided during onboarding.",
        "Usage data: disease detection photos, chat messages, farm logs, marketplace listings, settings, and general device information (browser type, app version).",
        "Location data: GPS or manually entered location for weather and local services.",
        "Payment data: billing status if you have a subscription; we do not store full card numbers.",
      ],
    },
    {
      id: "how-we-use-it",
      paragraphs: [
        "We use data to provide the service, manage accounts, and offer customer support.",
        "We process relevant data to run disease detection, weather forecasts, crop planning, and AI assistant responses.",
        "Aggregated or anonymized data may be used for security, fraud prevention, analytics, and product improvement.",
        "Data may be disclosed to meet legal obligations or based on legitimate interests.",
      ],
    },
    {
      id: "location-data",
      paragraphs: [
        "The weather module requests your location for accurate forecasts. You can grant permission or select an area manually.",
        "Location data is used only for weather, local alerts, and related agricultural advice — it is not sold to third parties.",
        "You may revoke location permission in device settings at any time; some features may be limited.",
      ],
    },
    {
      id: "third-party-services",
      paragraphs: [
        "Google Gemini (or equivalent AI): processes images and chat context for disease detection. Their privacy policy applies.",
        "OpenWeather (or equivalent): coordinates or location may be sent for weather data.",
        "Supabase: authentication, database, and file storage.",
        "Payment processors: for subscription transactions — only necessary billing information is shared.",
        "We do not sell your data to third parties. Service providers are bound by contract to protect data.",
      ],
    },
    {
      id: "data-retention",
      paragraphs: [
        "Profile and farm data are kept while your account is active. After cancellation, data is deleted or anonymized within a reasonable period.",
        "Disease detection photos and history are stored to display in your account; you may request deletion in settings.",
        "Some logs may be retained for a limited time for legal, security, or dispute resolution purposes.",
      ],
    },
    {
      id: "user-rights",
      paragraphs: [
        "You may request to access, correct, or delete your data in some cases — via settings or by contacting support@agrisense.ai.",
        "You may opt out of marketing communications.",
        "You have the right to lodge a complaint under Bangladesh and applicable law.",
        "We aim to respond to requests within a reasonable timeframe.",
      ],
    },
    {
      id: "cookies",
      paragraphs: [
        "We use cookies or local storage on the website for sessions, language preference (localStorage), and theme settings.",
        "Essential cookies are used for account login. Analytics cookies may be used in a limited way — you can control them in browser settings.",
        "Disabling cookies may prevent some features from working correctly.",
      ],
    },
    {
      id: "contact-privacy",
      paragraphs: [
        "For privacy questions or data access/deletion requests, contact privacy@agrisense.ai or use the /contact page.",
        "Include your account email and details of your request so we can verify quickly.",
        "When this policy is updated, the date on this page will change.",
      ],
    },
  ],
};

export function getPrivacyBodies(lang: Language): LegalSectionBody[] {
  return privacyBodies[lang];
}
