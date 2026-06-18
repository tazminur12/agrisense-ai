import type { TranslationKey } from "@/lib/translations";
import type { Language } from "@/types";

export const TERMS_LAST_UPDATED = new Date("2026-06-01");

export type LegalSectionMeta = {
  id: string;
  titleKey: TranslationKey;
};

export const termsSectionMeta: LegalSectionMeta[] = [
  { id: "account-responsibilities", titleKey: "termsPage.sectionAccount" },
  { id: "acceptable-use", titleKey: "termsPage.sectionAcceptableUse" },
  { id: "marketplace-transactions", titleKey: "termsPage.sectionMarketplace" },
  { id: "payment-subscriptions", titleKey: "termsPage.sectionPayment" },
  { id: "data-ai-usage", titleKey: "termsPage.sectionDataAi" },
  { id: "termination", titleKey: "termsPage.sectionTermination" },
  { id: "liability", titleKey: "termsPage.sectionLiability" },
  { id: "changes-to-terms", titleKey: "termsPage.sectionChanges" },
];

export type LegalSectionBody = {
  id: string;
  paragraphs: string[];
};

const termsBodies: Record<Language, LegalSectionBody[]> = {
  bn: [
    {
      id: "account-responsibilities",
      paragraphs: [
        "AgriSense AI ব্যবহার করতে আপনাকে একটি অ্যাকাউন্ট তৈরি করতে হতে পারে। নিবন্ধনের সময় দেওয়া তথ্য সঠিক ও হালনাগাদ রাখা আপনার দায়িত্ব।",
        "আপনার লগইন তথ্য গোপন রাখুন। আপনার অ্যাকাউন্টের মাধ্যমে করা কার্যকলাপের জন্য আপনি দায়ী থাকবেন, যতক্ষণ না প্রমাণিত হয় যে অননুমোদিত প্রবেশ হয়েছে এবং আপনি আমাদের তাৎক্ষণিক জানিয়েছেন।",
        "একজন ব্যক্তি বা প্রতিষ্ঠান একটি অ্যাকাউন্টের জন্য যোগ্য। ভুয়া পরিচয়, প্রতারণামূলক তথ্য বা অন্যের তথ্য ব্যবহার নিষিদ্ধ।",
      ],
    },
    {
      id: "acceptable-use",
      paragraphs: [
        "আপনি প্ল্যাটফর্মটি কেবল বৈধ কৃষি-সংক্রান্ত উদ্দেশ্যে ব্যবহার করবেন। স্প্যাম, হয়রানি, মিথ্যা তথ্য ছড়ানো, বা অন্য ব্যবহারকারীকে ক্ষতিগ্রস্ত করার চেষ্টা নিষিদ্ধ।",
        "স্বয়ংক্রিয় স্ক্র্যাপিং, রিভার্স ইঞ্জিনিয়ারিং, সেবা অতিরিক্ত লোড দেওয়া, বা নিরাপত্তা ব্যবস্থা এড়ানোর চেষ্টা করা যাবে না।",
        "এআই রোগ নির্ণয় পরামর্শমূলক — চিকিৎসা সিদ্ধান্তের জন্য স্থানীয় কৃষি কর্মকর্তা বা বিশেষজ্ঞের পরামর্শ নেওয়া উচিত।",
      ],
    },
    {
      id: "marketplace-transactions",
      paragraphs: [
        "বাজার মডিউল ক্রেতা ও বিক্রেতাকে সংযুক্ত করে; AgriSense AI মধ্যস্বত্বভোগী নয়। তালিকার বিষয়বস্তু, দাম ও লেনদেনের শর্তাবলী সরাসরি ক্রেতা-বিক্রেতার মধ্যে নির্ধারিত হয়।",
        "আমরা তালিকার সঠিকতা বা লেনদেন পূর্ণ করার নিশ্চয়তা দিই না। বিরোধের ক্ষেত্রে উভয় পক্ষকে সহযোগিতামূলকভাবে সমাধান করতে উৎসাহিত করি; আইনি বিরোধ স্থানীয় আইন ও আদালতের অধীন।",
        "নিষিদ্ধ পণ্য, ভুয়া তালিকা বা প্রতারণামূলক কার্যকলাপের জন্য অ্যাকাউন্ট স্থগিত বা বাতিল করা হতে পারে।",
      ],
    },
    {
      id: "payment-subscriptions",
      paragraphs: [
        "কিছু ফিচার বিনামূল্যে; প্রিমিয়াম প্ল্যানের জন্য সাবস্ক্রিপশন ফি প্রযোজ্য হতে পারে। মূল্য pricing পৃষ্ঠায় প্রকাশিত থাকে এবং আগাম নোটিশে পরিবর্তন হতে পারে।",
        "সাবস্ক্রিপশন নবায়ন, বাতিল ও রিফান্ড নীতি নির্বাচিত প্ল্যান ও প্রচারের সময় প্রযোজ্য শর্ত অনুযায়ী হয়। বাতিল করলে বিলিং চক্রের শেষ পর্যন্ত অ্যাক্সেস থাকতে পারে।",
        "পেমেন্ট তৃতীয় পক্ষের প্রসেসরের মাধ্যমে নিরাপদে প্রক্রিয়া করা হয়; আমরা সম্পূর্ণ কার্ড বিবরণ সংরক্ষণ করি না।",
      ],
    },
    {
      id: "data-ai-usage",
      paragraphs: [
        "রোগ নির্ণয় ও এআই সহকারীর জন্য আপনি যে ফসলের ছবি ও বার্তা আপলোড করেন, সেগুলো প্রক্রিয়ার জন্য আমাদের সার্ভার ও তৃতীয় পক্ষের এআই সেবা (যেমন Google Gemini) ব্যবহার করা হতে পারে।",
        "ছবি শনাক্তকরণ উদ্দেশ্যে বিশ্লেষণ করা হয়; মডেল উন্নতির জন্য গোষ্ঠীগত বা অজ্ঞাতনামা ডেটা ব্যবহার করা হতে পারে, ব্যক্তিগত শনাক্তকরণযোগ্য তথ্য ছাড়া, যদি না আপনি আলাদাভাবে সম্মতি দেন।",
        "আপলোড করা ছবিতে মানুষ, নম্বর প্লেট বা অপ্রাসঙ্গিক ব্যক্তিগত তথ্য না রাখার জন্য অনুরোধ করি। বিস্তারিত গোপনীয়তা নীতিতে দেখুন।",
        "এআই ফলাফল সম্ভাবনামূলক — ১০০% নির্ভুলতার গ্যারান্টি দিই না। গুরুত্বপূর্ণ সিদ্ধান্তে স্থানীয় বিশেষজ্ঞ যাচাই করুন।",
      ],
    },
    {
      id: "termination",
      paragraphs: [
        "আপনি যেকোনো সময় সেটিংস থেকে অ্যাকাউন্ট বাতিল করতে পারেন। বাতিলের পর কিছু ডেটা আইনি বাধ্যবাধকতা বা বৈধ ব্যবসায়িক উদ্দেশ্যে সীমিত সময় সংরক্ষিত থাকতে পারে।",
        "শর্তাবলী লঙ্ঘন, প্রতারণা বা সেবার অপব্যবহারের ক্ষেত্রে আমরা সতর্কতা ছাড়াই অ্যাকাউন্ট স্থগিত বা বাতিল করতে পারি।",
        "বাতিলের পর কিছু ধারা (দায় সীমাবদ্ধতা, বিরোধ নিষ্পত্তি) কার্যকর থাকতে পারে।",
      ],
    },
    {
      id: "liability",
      paragraphs: [
        "AgriSense AI \"যেমন আছে\" ভিত্তিতে প্রদান করা হয়। ফসল ক্ষতি, আয় হ্রাস, বাজার লেনদেন ব্যর্থতা বা এআই ভুল শনাক্তকরণ থেকে উদ্ভূত ক্ষতির জন্য আমরা আইনি সীমার মধ্যে দায়ী নই।",
        "আমাদের সর্বোচ্চ দায় সেই পরিমাণ ফি পর্যন্ত সীমিত যা গত ১২ মাসে আপনি প্রদান করেছেন, যদি প্রযোজ্য হয়।",
        "কিছু এখতিয়ারে ঐচ্ছিক দায় সীমাবদ্ধতা প্রযোজ্য নাও হতে পারে; সেসব ক্ষেত্রে স্থানীয় আইন প্রাধান্য পাবে।",
      ],
    },
    {
      id: "changes-to-terms",
      paragraphs: [
        "আমরা সময়ে সময়ে এই শর্তাবলী হালনাগাদ করতে পারি। গুরুত্বপূর্ণ পরিবর্তনের ক্ষেত্রে অ্যাপ, ইমেইল বা ওয়েবসাইটে নোটিশ দেওয়া হবে।",
        "হালনাগাদের পর সেবা ব্যবহার চালিয়ে গেলে নতুন শর্তাবলী মেনে নেওয়া বলে গণ্য হবে। অসম্মত হলে অ্যাকাউন্ট বাতিল করুন।",
        "সর্বশেষ সংস্করণের তারিখ এই পৃষ্ঠার শীর্ষে উল্লেখ করা আছে।",
      ],
    },
  ],
  en: [
    {
      id: "account-responsibilities",
      paragraphs: [
        "You may need to create an account to use AgriSense AI. You are responsible for keeping registration information accurate and up to date.",
        "Keep your login credentials confidential. You are responsible for activity under your account unless you can show unauthorized access and that you notified us promptly.",
        "One account per eligible individual or organization. Fake identity, fraudulent information, or use of another person's details is prohibited.",
      ],
    },
    {
      id: "acceptable-use",
      paragraphs: [
        "You will use the platform only for lawful agriculture-related purposes. Spam, harassment, spreading false information, or attempting to harm other users is prohibited.",
        "Automated scraping, reverse engineering, overloading the service, or attempting to bypass security measures is not allowed.",
        "AI disease detection is advisory — consult local agricultural officers or experts for treatment decisions.",
      ],
    },
    {
      id: "marketplace-transactions",
      paragraphs: [
        "The marketplace module connects buyers and sellers; AgriSense AI is not a middleman. Listing content, pricing, and transaction terms are agreed directly between parties.",
        "We do not guarantee listing accuracy or completion of transactions. In disputes, we encourage cooperative resolution; legal disputes are subject to local law and courts.",
        "Accounts may be suspended or terminated for prohibited goods, fake listings, or fraudulent activity.",
      ],
    },
    {
      id: "payment-subscriptions",
      paragraphs: [
        "Some features are free; premium plans may require subscription fees. Prices are published on the pricing page and may change with advance notice.",
        "Renewal, cancellation, and refund policies follow the terms applicable to your selected plan and promotions. After cancellation, access may continue until the end of the billing cycle.",
        "Payments are processed securely through third-party processors; we do not store full card details.",
      ],
    },
    {
      id: "data-ai-usage",
      paragraphs: [
        "Crop photos and messages you upload for disease detection and the AI assistant may be processed using our servers and third-party AI services (such as Google Gemini).",
        "Images are analyzed for identification purposes; aggregated or anonymized data may be used to improve models without personally identifiable information, unless you provide separate consent.",
        "Please avoid including people, license plates, or unrelated personal information in uploaded images. See the Privacy Policy for details.",
        "AI results are probabilistic — we do not guarantee 100% accuracy. Verify with local experts for important decisions.",
      ],
    },
    {
      id: "termination",
      paragraphs: [
        "You may cancel your account at any time from settings. After cancellation, some data may be retained for a limited period for legal obligations or legitimate business purposes.",
        "We may suspend or terminate accounts without notice for violations, fraud, or misuse of the service.",
        "Some provisions (liability limits, dispute resolution) may survive termination.",
      ],
    },
    {
      id: "liability",
      paragraphs: [
        "AgriSense AI is provided \"as is.\" We are not liable within legal limits for crop loss, reduced income, failed marketplace transactions, or incorrect AI detections.",
        "Our maximum liability is limited to fees you paid in the preceding 12 months, where applicable.",
        "Some jurisdictions do not allow certain liability limitations; local law will prevail where required.",
      ],
    },
    {
      id: "changes-to-terms",
      paragraphs: [
        "We may update these Terms from time to time. Material changes will be communicated via the app, email, or website.",
        "Continued use after updates constitutes acceptance of the new Terms. If you disagree, cancel your account.",
        "The date of the latest version is shown at the top of this page.",
      ],
    },
  ],
};

export function getTermsBodies(lang: Language): LegalSectionBody[] {
  return termsBodies[lang];
}
