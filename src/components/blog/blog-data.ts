import type { TranslationKey } from "@/lib/translations";
import { BookOpen, Cpu, Trophy, type LucideIcon } from "lucide-react";

export type BlogCategory = "farming-tips" | "technology" | "success-stories";

export interface BlogAuthor {
  name: string;
  role: string;
  avatar: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  readTimeMinutes: number;
  featuredImage: string;
  author: BlogAuthor;
  content: string[];
}

export const BLOG_POSTS_PER_PAGE = 6;

export const blogPosts: BlogPost[] = [
  {
    slug: "winter-vegetable-planning",
    title: "শীতকালীন সবজি চাষের পরিকল্পনা — কোন ফসল কখন বপন করবেন",
    excerpt:
      "শীত মৌসুমে টমেটো, বাঁধাকপি ও মুলা চাষে সফল হতে জমি প্রস্তুতি, বীজ নির্বাচন ও সেচ সময়সূচি জানুন।",
    category: "farming-tips",
    publishedAt: "2026-01-12",
    readTimeMinutes: 6,
    featuredImage:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80",
    author: {
      name: "ফারহানা আক্তার",
      role: "কৃষি বিশেষজ্ঞ",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    },
    content: [
      "শীতকাল বাংলাদেশের উত্তরাঞ্চলে সবজি চাষের সোনালি সময়। ঠান্ডা আবহাওয়া অনেক পোকামাকড় কমায়, ফলে কম কীটনাশক লাগে। তবে সঠিক সময়ে বপন না করলে ফলন কমে যেতে পারে।",
      "টমেটোর জন্য রোপা তৈরি করুন অক্টোবরের শেষ থেকে নভেম্বরের মধ্যে। জমি ভালোভাবে চাষ করে জৈব সার মিশিয়ে নিন। বাঁধাকপি সরাসরি বীজ বপনে ভালো হয় — সারি থেকে সারি ৪৫ সেন্টিমিটার রাখুন।",
      "সেচের ক্ষেত্রে সকালে হালকা সেচ দিন। বিকেলে পাতায় জল জমলে ছত্রাকজনিত রোগ দেখা দিতে পারে। মাটির আর্দ্রতা মাথায় রেখে সেচ দিন, অতিরিক্ত পানি দেবেন না।",
      "ফসল পরিকল্পনা মডিউলে আপনার জমির আকার ও অবস্থান দিয়ে লাভের হিসাব করতে পারেন। এতে কোন সবজি কতটা লাভজনক হবে তা আগে থেকেই দেখা যায়।",
    ],
  },
  {
    slug: "rice-blast-early-signs",
    title: "ধানের ব্লাস্ট রোগ — প্রাথমিক লক্ষণ ও দ্রুত ব্যবস্থা",
    excerpt:
      "পাতায় হীরার মতো দাগ দেখলে দেরি করবেন না। মাঠে দাঁড়িয়ে যা করবেন তার সংক্ষিপ্ত নির্দেশিকা।",
    category: "farming-tips",
    publishedAt: "2026-01-28",
    readTimeMinutes: 5,
    featuredImage:
      "https://images.unsplash.com/photo-1530836369250-59c0913269ba?w=1200&q=80",
    author: {
      name: "রহিম উদ্দিন",
      role: "ফিল্ড অ্যাডভাইজর",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    },
    content: [
      "ধানের ব্লাস্ট রোগ পাইরিকুলারিয়া ছত্রাকের কারণে হয়। প্রথমে পাতার গিরদে ছোট হীরার মতো দাগ দেখা যায়, পরে সেগুলো বড় হয়ে পুরো পাতা শুকিয়ে যেতে পারে।",
      "রোগ শনাক্ত হলে আক্রান্ত পাতা সংগ্রহ করে পুড়িয়ে ফেলুন। ছত্রাক ছড়ায়, তাই একই সরঞ্জাম অন্য জমিতে ব্যবহার করবেন না।",
      "AgriSense AI-র রোগ নির্ণয়ে ছবি তুলে আপলোড করলে গুরুত্ব ও চিকিৎসার পরামর্শ পাবেন। বাংলায় সহজ ভাষায় বোঝানো হয়, মাঠে দাঁড়িয়েই পড়তে পারবেন।",
      "প্রতিরোধে প্রতিরোধী জাত বেছে নিন এবং নাইট্রোজেন সার সময়মতো, পরিমাণমতো দিন। অতিরিক্ত নাইট্রোজেন ব্লাস্ট বাড়ায়।",
    ],
  },
  {
    slug: "soil-testing-basics",
    title: "মাটি পরীক্ষা ছাড়া সার দেবেন না — মৌলিক গাইড",
    excerpt:
      "কোন সার কতটা লাগবে তা অনুমানে নয়, মাটির pH ও পুষ্টি দেখে ঠিক করুন।",
    category: "farming-tips",
    publishedAt: "2025-12-05",
    readTimeMinutes: 7,
    featuredImage:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&q=80",
    author: {
      name: "ফারহানা আক্তার",
      role: "কৃষি বিশেষজ্ঞ",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    },
    content: [
      "অনেক কৃষক অভিজ্ঞতায় সার দেন, কিন্তু মাটির ধরন জেলা ভেদে আলাদা। একই পরিমাণ ইউরিয়া এক জমিতে লাভ দেয়, পাশের জমিতে ক্ষতি করতে পারে।",
      "মাটি নমুনা নিন জমির বিভিন্ন স্থান থেকে ৬–৮ ইঞ্চি গভীরে। শুকিয়ে কৃষি অফিস বা অনুমোদিত ল্যাবে পাঠান। ফলাফল সাধারণত এক সপ্তাহের মধ্যে পাওয়া যায়।",
      "pH ৬ থেকে ৭ এর মধ্যে থাকলে বেশিরভাগ ফসল ভালো হয়। খুব অম্লীয় মাটিতে খোলা চুন কিংবা ডলোমাইট বিবেচনা করুন — পরামর্শকের নির্দেশ মেনে।",
      "খামার জার্নালে মাটি পরীক্ষার তারিখ ও ফলাফল রাখলে পরের মৌসুমে তুলনা করা সহজ হয়।",
    ],
  },
  {
    slug: "ai-disease-detection-field-tips",
    title: "মাঠে এআই দিয়ে রোগ শনাক্ত — ছবি তোলার ৫টি টিপস",
    excerpt:
      "সঠিক ছবি মানে সঠিক রোগ শনাক্ত। ক্যামেরা হাতে নিয়ে যা করবেন আর যা করবেন না।",
    category: "technology",
    publishedAt: "2026-02-14",
    readTimeMinutes: 4,
    featuredImage:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80",
    author: {
      name: "সাদিয়া হাসান",
      role: "প্রোডাক্ট টিম",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    },
    content: [
      "এআই মডেল ছবির মান দেখে। ঝাপসা, অন্ধকার বা খুব দূর থেকে তোলা ছবিতে ফলাফল কম নির্ভুল হয়।",
      "দিনের আলোতে, অসুস্থ পাতাকে ফোকাসে রেখে তুলুন। সম্ভব হলে একই ফ্রেমে সুস্থ পাতাও রাখুন — তুলনা সহজ হয়।",
      "ছাতা বা টুপির ছায়া পাতায় পড়লে সরিয়ে নিন। ফ্ল্যাশ চালু করলে রঙ বিকৃত হতে পারে।",
      "একাধিক কোণ থেকে ছবি দিলে নির্ভুলতা বাড়ে। AgriSense AI গ্যালারি থেকে ৩টি পর্যন্ত ছবি একসাথে পাঠাতে দেয়।",
      "ফলাফল সংরক্ষণ করুন — পরের বছর একই জমিতে রোগ ফিরে এলে তুলনা করতে সুবিধা হবে।",
    ],
  },
  {
    slug: "weather-alerts-monsoon",
    title: "বর্ষায় আবহাওয়া সতর্কতা কীভাবে কাজে লাগবেন",
    excerpt:
      "ঝড়ের আগে ফসল রক্ষা ও সেচ পরিকল্পনায় আবহাওয়া মডিউলের ব্যবহার।",
    category: "technology",
    publishedAt: "2025-11-20",
    readTimeMinutes: 5,
    featuredImage:
      "https://images.unsplash.com/photo-1527482792277-8c8a4e4b1d9c?w=1200&q=80",
    author: {
      name: "সাদিয়া হাসান",
      role: "প্রোডাক্ট টিম",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    },
    content: [
      "বর্ষায় হঠাৎ বৃষ্টি ও বন্যা কৃষকের সবচেয়ে বড় উদ্বেগ। ১৪ দিনের পূর্বাভাস দেখে সেচ ও সার দেওয়ার সময় ঠিক করুন।",
      "আবহাওয়া মডিউলে বৃষ্টির সম্ভাবনা ৭০% এর উপরে গেলে নতুন সার প্রয়োগ এড়িয়ে চলুন। সার ধুয়ে যেতে পারে।",
      "ঝড় সতর্কতা এলে খোলা জমির পাকা ফসল যত দ্রুত সম্ভব সংগ্রহের পরিকল্পনা করুন। নোটিফিকেশন চালু রাখুন।",
      "ইউনিয়ন পর্যায়ের ডেটা পেলে স্থানীয় পরিস্থিতি বোঝা সহজ — শুধু জেলা গড়ে ভরসা করবেন না।",
    ],
  },
  {
    slug: "offline-first-farming-apps",
    title: "মাঠে ইন্টারনেট দুর্বল? অফলাইন-বান্ধব কৃষি অ্যাপের দিকে",
    excerpt:
      "ডেটা সিঙ্ক, ক্যাশ ও এসএমএস ব্যাকআপ — গ্রামীণ সংযোগের বাস্তবতা নিয়ে আমাদের চিন্তা।",
    category: "technology",
    publishedAt: "2025-10-08",
    readTimeMinutes: 8,
    featuredImage:
      "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=1200&q=80",
    author: {
      name: "ইমরান হোসেন",
      role: "সহ-প্রতিষ্ঠাতা",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    },
    content: [
      "বাংলাদেশের অনেক গ্রামে ৪জি এখনও অস্থির। কৃষি সিদ্ধান্ত মাঠে নিতে হয়, তাই অ্যাপকে সংযোগ ছাড়াও কাজ করতে হবে।",
      "AgriSense AI-তে রোগ শনাক্তকরণের ইতিহাস ও খামার ডেটা ডিভাইসে ক্যাশ করা হয়। সংযোগ ফিরলে স্বয়ংক্রিয়ভাবে সিঙ্ক হয়।",
      "আমরা ভবিষ্যতে এসএমএস সতর্কতা যোগ করছি — যাদের স্মার্টফোন নেই তাদের জন্যও।",
      "প্রযুক্তি শুধু শহরের কৃষকের নয় — প্রতিটি ইউনিয়ন পর্যন্ত পৌঁছানোই আমাদের লক্ষ্য।",
    ],
  },
  {
    slug: "salma-potato-profit-story",
    title: "সালমার আলু খামার — পরিকল্পনায় ৪০% লাভ বাড়ানোর গল্প",
    excerpt:
      "রাজশাহীর একজন কৃষক কীভাবে ফসল পরিকল্পনা ও বাজার ডেটা দিয়ে মৌসুম বদলে লাভ বাড়ালেন।",
    category: "success-stories",
    publishedAt: "2026-02-01",
    readTimeMinutes: 6,
    featuredImage:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=1200&q=80",
    author: {
      name: "রহিম উদ্দিন",
      role: "ফিল্ড অ্যাডভাইজর",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    },
    content: [
      "সালমা বেগম রাজশাহীতে ৩ বিঘা জমিতে আলু ও গম চালান। আগে অনুমানে ফসল বেছে নিতেন, কখনো লাভ, কখনো লোকসান।",
      "গত শীতে AgriSense AI-র ফসল পরিকল্পনা মডিউলে মাটি ও বাজার দাম দিয়ে হিসাব করলেন। আলুর পরিবর্তে আংশিক জমিতে মসুর ডাল লাগানোর পরামর্শ পেলেন।",
      "ফলাফল: মোট আয় ৪০% বেড়েছে। বাজার মডিউলে সরাসরি ক্রেতার সাথে যোগাযোগ করে মধ্যস্বত্বভোগী কমিয়েছেন।",
      "“এখন আমি জানি কোন ফসল কেন লাগাব” — সালমার কথায় পরিকল্পনার গুরুত্ব স্পষ্ট।",
    ],
  },
  {
    slug: "kushtia-disease-detection-cooperative",
    title: "কুষ্টিয়ায় ২০০ কৃষকের সমবায় — এক অ্যাপে রোগ শনাক্ত",
    excerpt:
      "সমবায়ের সদস্যরা মিলে রোগ নির্ণয় ডেটা শেয়ার করে প্রতিবেশী গ্রামেও সতর্ক থাকেন।",
    category: "success-stories",
    publishedAt: "2025-12-18",
    readTimeMinutes: 5,
    featuredImage:
      "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1200&q=80",
    author: {
      name: "ফারহানা আক্তার",
      role: "কৃষি বিশেষজ্ঞ",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    },
    content: [
      "কুষ্টিয়ার দক্ষিণাঞ্চলে ধান ও গমের ব্লাস্ট প্রায়ি প্রতি বছর দেখা দেয়। গত মৌসুমে স্থানীয় সমবায় AgriSense AI ব্যবহার শুরু করে।",
      "সদস্যরা রোগ শনাক্ত করলে ইতিহাসে সবাই দেখতে পায়। এক গ্রামে নতুন রোগ দেখা দিলে পাশের গ্রাম আগে থেকে সতর্ক হয়।",
      "২০০ কৃষকের মধ্যে ৮৫% বলেছেন ওষুধের খরচ কমেছে — কারণ ভুল শনাক্ত কম হয়েছে।",
      "সমবায়ের সচিব বলেন, “ছবি তুলে ফলাফল পাওয়া আগে কল্পনাও করিনি।”",
    ],
  },
  {
    slug: "jashore-marketplace-direct-sales",
    title: "যশোর থেকে ঢাকায় সরাসরি — বাজার মডিউলে লাভ দ্বিগুণ",
    excerpt:
      "টমেটো চাষি করিম মিয়া মধ্যস্বত্বভোগী ছাড়া ক্রেতার কাছে পৌঁছানোর অভিজ্ঞতা।",
    category: "success-stories",
    publishedAt: "2025-11-02",
    readTimeMinutes: 4,
    featuredImage:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=1200&q=80",
    author: {
      name: "ইমরান হোসেন",
      role: "সহ-প্রতিষ্ঠাতা",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    },
    content: [
      "করিম মিয়া যশোরে টমেটো চাষ করেন। আগে আড়তের দালালের কাছে বিক্রি করতেন — দাম নিজের হাতে নয়।",
      "বাজার মডিউলে তালিকা দিয়ে ঢাকার একটি হোটেল সরাসরি যোগাযোগ করেছে। পরিবহন ব্যবস্থা নিজেরা করলেও দাম ভালো পেয়েছেন।",
      "“একই টমেটোতে আগের চেয়ে দ্বিগুণ দাম” — তার হিসাব। প্রোফাইলে যাচাইকৃত ব্যাজ ক্রেতার বিশ্বাস বাড়িয়েছে।",
      "পরের লক্ষ্য: ঋৎুভিত্তিক চুক্তি করে নিয়মিত ক্রেতা তৈরি করা।",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getBlogPostBySlug(slug);
  if (!current) return [];

  return blogPosts
    .filter((post) => post.slug !== slug && post.category === current.category)
    .slice(0, limit);
}

export const blogCategoryOrder: BlogCategory[] = [
  "farming-tips",
  "technology",
  "success-stories",
];

export const blogCategoryMeta: Record<
  BlogCategory,
  { labelKey: TranslationKey; icon: LucideIcon }
> = {
  "farming-tips": {
    labelKey: "blogPage.categoryFarmingTips",
    icon: BookOpen,
  },
  technology: {
    labelKey: "blogPage.categoryTechnology",
    icon: Cpu,
  },
  "success-stories": {
    labelKey: "blogPage.categorySuccessStories",
    icon: Trophy,
  },
};
