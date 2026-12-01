import type { DiseaseAnalysisResult } from "@/components/disease-detection/disease-detection-data";

export interface DiseaseKnowledgeEntry {
  cause: { bn: string; en: string };
  treatment: { bn: string[]; en: string[] };
  pesticide: { bn: string; en: string };
}

/** Treatment knowledge keyed by ML model disease slug. */
export const DISEASE_KNOWLEDGE: Record<string, DiseaseKnowledgeEntry> = {
  tomato_bacterial_spot: {
    cause: {
      bn: "Xanthomonas ব্যাকটেরিয়া দ্বারা সৃষ্ট। ভেজা ও গরম আবহাওয়ায় দ্রুত ছড়ায়।",
      en: "Caused by Xanthomonas bacteria. Spreads quickly in warm, wet conditions.",
    },
    treatment: {
      bn: [
        "আক্রান্ত পাতা ও ফল সংগ্রহ করে ধ্বংস করুন",
        "সেচ ড্রিপ পদ্ধতিতে দিন, পাতায় পানি পড়া এড়িয়ে চলুন",
        "প্রতিরোধী টমেটো জাত ব্যবহার করুন",
      ],
      en: [
        "Remove and destroy infected leaves and fruit",
        "Use drip irrigation and avoid wetting foliage",
        "Plant resistant tomato varieties",
      ],
    },
    pesticide: {
      bn: "কপার হাইড্রোক্সাইড ৫০% WP — ২.৫ গ্রাম/লিটার, ৭–১০ দিন পর পর",
      en: "Copper hydroxide 50% WP — 2.5 g/L, repeat every 7–10 days",
    },
  },
  tomato_early_blight: {
    cause: {
      bn: "Alternaria solani ছত্রাক। পুরানো পাতায় শুরু হয়, আর্দ্র আবহাওয়ায় ছড়ায়।",
      en: "Alternaria solani fungus. Starts on older leaves and spreads in humid weather.",
    },
    treatment: {
      bn: [
        "আক্রান্ত পাতা সংগ্রহ করে পুড়িয়ে ফেলুন",
        "গাছের নিচের পাতা ছেঁটে ফেলুন",
        "ফসলের পর পর্যাপ্ত বায়ু চলাচল রাখুন",
      ],
      en: [
        "Collect and burn infected leaves",
        "Prune lower leaves near the soil",
        "Maintain good airflow between plants",
      ],
    },
    pesticide: {
      bn: "ম্যানকোজেব ৭৫% WP — ২ গ্রাম/লিটার, ১০ দিন পর পর",
      en: "Mancozeb 75% WP — 2 g/L, repeat every 10 days",
    },
  },
  tomato_late_blight: {
    cause: {
      bn: "Phytophthora infestans ছত্রাক। ঠান্ডা-আর্দ্র আবহাওয়ায় দ্রুত ধ্বংসাত্মক।",
      en: "Phytophthora infestans fungus. Destructive in cool, wet weather.",
    },
    treatment: {
      bn: [
        "আক্রান্ত গাছ তুলে ফেলুন",
        "মাঠে জমে থাকা পানি নিষ্কাশন করুন",
        "প্রতিরোধী জাত ও উন্নত বায়ুচলাচল নিশ্চিত করুন",
      ],
      en: [
        "Remove infected plants immediately",
        "Improve field drainage",
        "Use resistant varieties and ensure airflow",
      ],
    },
    pesticide: {
      bn: "ম্যান্ডিপ্রোপামিড — লেবেল অনুযায়ী, রোগ দেখা মাত্রই স্প্রে",
      en: "Mandipropamid — spray at first sign per label directions",
    },
  },
  tomato_leaf_mold: {
    cause: {
      bn: "Passalora fulva ছত্রাক। গ্রিনহাউসে বেশি দেখা যায়, উচ্চ আর্দ্রতায় ছড়ায়।",
      en: "Passalora fulva fungus. Common in greenhouses under high humidity.",
    },
    treatment: {
      bn: [
        "আর্দ্রতা কমিয়ে বায়ুচলাচল বাড়ান",
        "আক্রান্ত পাতা সরিয়ে ফেলুন",
        "ঘন চাষ এড়িয়ে চলুন",
      ],
      en: [
        "Reduce humidity and improve ventilation",
        "Remove infected leaves",
        "Avoid overcrowding plants",
      ],
    },
    pesticide: {
      bn: "ক্লোরোথালোনিল ৭৫% WP — ২ গ্রাম/লিটার",
      en: "Chlorothalonil 75% WP — 2 g/L",
    },
  },
  tomato_septoria_leaf_spot: {
    cause: {
      bn: "Septoria lycopersici ছত্রাক। পুরানো পাতায় ছোট দাগ দিয়ে শুরু হয়।",
      en: "Septoria lycopersici fungus. Begins as small spots on lower leaves.",
    },
    treatment: {
      bn: [
        "আক্রান্ত পাতা সংগ্রহ করুন",
        "মাটিতে পড়ে থাকা পাতা পরিষ্কার রাখুন",
        "সেচ সকালে দিন যাতে পাতা দ্রুত শুকিয়ে যায়",
      ],
      en: [
        "Remove infected leaves",
        "Keep soil free of fallen debris",
        "Irrigate in the morning so leaves dry quickly",
      ],
    },
    pesticide: {
      bn: "ম্যানকোজেব + কার্বেন্ডাজিম — ২ গ্রাম/লিটার",
      en: "Mancozeb + carbendazim mix — 2 g/L",
    },
  },
  tomato_spider_mites: {
    cause: {
      bn: "Tetranychus urticae মাকড়। খরা ও গরম আবহাওয়ায় দ্রুত বৃদ্ধি পায়।",
      en: "Tetranychus urticae mites. Multiply quickly in hot, dry conditions.",
    },
    treatment: {
      bn: [
        "পাতার নিচে হলুদ দাগ ও জাল দেখলে আলাদা করুন",
        "পাতায় পানি স্প্রে করে আর্দ্রতা বাড়ান",
        "প্রাকৃতিক শিকারি (ladybird) সংরক্ষণ করুন",
      ],
      en: [
        "Isolate plants showing yellow stippling or webbing",
        "Increase humidity with foliar misting",
        "Preserve natural predators such as ladybirds",
      ],
    },
    pesticide: {
      bn: "অ্যাবামেকটিন ১.৮% EC — ১ মিলি/লিটার, পাতার নিচে স্প্রে",
      en: "Abamectin 1.8% EC — 1 ml/L, spray undersides of leaves",
    },
  },
  tomato_target_spot: {
    cause: {
      bn: "Corynespora cassiicola ছত্রাক। গরম-আর্দ্র পরিবেশে পাতায় গোলাকার দাগ সৃষ্টি করে।",
      en: "Corynespora cassiicola fungus. Creates circular leaf spots in warm, humid weather.",
    },
    treatment: {
      bn: [
        "আক্রান্ত পাতা সরিয়ে ফেলুন",
        "ফসল rotation অনুসরণ করুন",
        "অতিরিক্ত নাইট্রোজেন সার দেবেন না",
      ],
      en: [
        "Remove infected leaves",
        "Rotate crops between seasons",
        "Avoid excess nitrogen fertilizer",
      ],
    },
    pesticide: {
      bn: "অ্যাজোক্সিস্ট্রোবিন + ডিফেনোকোনাজল — ১ মিলি/লিটার",
      en: "Azoxystrobin + difenoconazole — 1 ml/L",
    },
  },
  tomato_yellow_leaf_curl: {
    cause: {
      bn: "Tomato Yellow Leaf Curl Virus (TYLCV), সাদা মাছি (Bemisia tabaci) দ্বারা ছড়ায়।",
      en: "Tomato Yellow Leaf Curl Virus (TYLCV), spread by whiteflies (Bemisia tabaci).",
    },
    treatment: {
      bn: [
        "আক্রান্ত গাছ তুলে ফেলুন",
        "সাদা মাছি নিয়ন্ত্রণ করুন",
        "TYLCV-প্রতিরোধী জাত ব্যবহার করুন",
      ],
      en: [
        "Remove infected plants",
        "Control whitefly populations",
        "Use TYLCV-resistant varieties",
      ],
    },
    pesticide: {
      bn: "ইমিডাক্লোপ্রিড ১৭.৮% SL — ০.৫ মিলি/লিটার (সাদা মাছি নিয়ন্ত্রণ)",
      en: "Imidacloprid 17.8% SL — 0.5 ml/L for whitefly control",
    },
  },
  tomato_mosaic_virus: {
    cause: {
      bn: "Tomato Mosaic Virus (ToMV) — দূষিত বীজ, স্পর্শ বা সরঞ্জাম দিয়ে ছড়ায়।",
      en: "Tomato Mosaic Virus (ToMV) — spread via infected seed, contact, or tools.",
    },
    treatment: {
      bn: [
        "আক্রান্ত গাছ সরিয়ে ফেলুন",
        "হাত ও সরঞ্জাম জীবাণুমুক্ত করুন",
        "পরিচ্ছন্ন বীজ ব্যবহার করুন",
      ],
      en: [
        "Remove infected plants",
        "Sanitize hands and tools between plants",
        "Use certified clean seed",
      ],
    },
    pesticide: {
      bn: "ভাইরাস — কীটনাশকে সরাসরি নিরাময় হয় না; প্রতিরোধমূলক পরিচ্ছন্ন চাষ করুন",
      en: "No direct cure — focus on sanitation and virus-free seed",
    },
  },
  tomato_healthy: {
    cause: {
      bn: "পাতায় কোনো রোগের লক্ষণ পাওয়া যায়নি।",
      en: "No disease symptoms detected on the leaf.",
    },
    treatment: {
      bn: [
        "নিয়মিত পর্যবেক্ষণ চালিয়ে যান",
        "সুষম সার ও সঠিক সেচ বজায় রাখুন",
        "প্রতিরোধমূলক fungicide প্রয়োজনে ব্যবহার করুন",
      ],
      en: [
        "Continue regular field monitoring",
        "Maintain balanced fertilization and irrigation",
        "Use preventive fungicides when conditions are risky",
      ],
    },
    pesticide: {
      bn: "প্রয়োজন নেই — সুস্থ গাছে কীটনাশক দেবেন না",
      en: "Not required — avoid unnecessary sprays on healthy plants",
    },
  },
  potato_early_blight: {
    cause: {
      bn: "Alternaria solani ছত্রাক। আর্দ্র আবহাওয়ায় পুরানো পাতায় সংক্রমণ শুরু হয়।",
      en: "Alternaria solani fungus. Infection starts on older leaves in humid conditions.",
    },
    treatment: {
      bn: [
        "আক্রান্ত পাতা সংগ্রহ করে পুড়িয়ে ফেলুন",
        "মাটি ঢেকে mulching করুন",
        "সেচ ড্রিপ পদ্ধতিতে দিন",
      ],
      en: [
        "Collect and burn infected leaves",
        "Mulch to reduce soil splash",
        "Use drip irrigation",
      ],
    },
    pesticide: {
      bn: "ম্যানকোজেব ৭৫% WP — ২ গ্রাম/লিটার",
      en: "Mancozeb 75% WP — 2 g/L",
    },
  },
  potato_late_blight: {
    cause: {
      bn: "Phytophthora infestans — ধানের ব্লাস্টের মতোই আলুর সবচেয়ে ধ্বংসাত্মক রোগ।",
      en: "Phytophthora infestans — the most destructive potato disease.",
    },
    treatment: {
      bn: [
        "আক্রান্ত গাছ তুলে ফেলুন",
        "বীজ আলু জীবাণুমুক্ত (certified) ব্যবহার করুন",
        "আর্দ্র আবহাওয়ায় প্রতিরোধমূলক স্প্রে শুরু করুন",
      ],
      en: [
        "Remove infected plants",
        "Use certified disease-free seed potatoes",
        "Start preventive sprays before wet weather",
      ],
    },
    pesticide: {
      bn: "ক্লোরোথালোনিল — ২ গ্রাম/লিটার, ৭–১০ দিন পর পর",
      en: "Chlorothalonil — 2 g/L, repeat every 7–10 days",
    },
  },
  potato_healthy: {
    cause: {
      bn: "আলু পাতায় রোগের লক্ষণ নেই।",
      en: "No disease symptoms on the potato leaf.",
    },
    treatment: {
      bn: [
        "সঞ্চয়স্থলে ভালো বায়ুচলাচল রাখুন",
        "নিয়মিত পর্যবেক্ষণ চালিয়ে যান",
      ],
      en: [
        "Ensure good ventilation in storage",
        "Continue regular crop monitoring",
      ],
    },
    pesticide: {
      bn: "প্রয়োজন নেই",
      en: "Not required",
    },
  },
  corn_cercospora_gray_leaf_spot: {
    cause: {
      bn: "Cercospora zeae-maydis ছত্রাক। গরম-আর্দ্র আবহাওয়ায় পাতায় ধূসর দাগ।",
      en: "Cercospora zeae-maydis fungus. Gray rectangular spots in warm, humid weather.",
    },
    treatment: {
      bn: [
        "আক্রান্ত পাতা মাটি থেকে সরিয়ে ফেলুন",
        "প্রতিরোধী ভুট্টা জাত ব্যবহার করুন",
        "crop rotation অনুসরণ করুন",
      ],
      en: [
        "Remove infected crop residue",
        "Plant resistant corn hybrids",
        "Rotate with non-host crops",
      ],
    },
    pesticide: {
      bn: "প্রোপিকোনাজল — ১ মিলি/লিটার, tasseling-এর আগে",
      en: "Propiconazole — 1 ml/L, apply before tasseling",
    },
  },
  corn_common_rust: {
    cause: {
      bn: "Puccinia sorghi ছত্রাক। পাতায় মলয়চা বাদামি রংয়ের ফোসকা দেখা যায়।",
      en: "Puccinia sorghi fungus. Rust-colored pustules appear on leaves.",
    },
    treatment: {
      bn: [
        "প্রতিরোধী জাত বপন করুন",
        "আক্রান্ত পাতা সংগ্রহ করুন",
        "ভালো nitrogen management রাখুন",
      ],
      en: [
        "Plant resistant hybrids",
        "Remove heavily infected leaves",
        "Maintain balanced nitrogen levels",
      ],
    },
    pesticide: {
      bn: "ট্রায়ফ্লক্সিস্ট্রোবিন — ১ মিলি/লিটার, প্রাথমিক লক্ষণে",
      en: "Trifloxystrobin — 1 ml/L at first symptoms",
    },
  },
  corn_northern_leaf_blight: {
    cause: {
      bn: "Exserohilum turcicum ছত্রাক। পাতায় দীর্ঘ উপবৃত্তাকার বাদামি দাগ দেখা যায়।",
      en: "Exserohilum turcicum fungus. Long elliptical tan lesions on leaves.",
    },
    treatment: {
      bn: [
        "আক্রান্ত crop residue ধ্বংস করুন",
        "প্রতিরোধী জাত ব্যবহার করুন",
        "ঘন বপন এড়িয়ে চলুন",
      ],
      en: [
        "Destroy infected crop residue",
        "Use resistant hybrids",
        "Avoid overly dense planting",
      ],
    },
    pesticide: {
      bn: "অ্যাজোক্সিসট্রোবিন — ১ মিলি/লিটার",
      en: "Azoxystrobin — 1 ml/L",
    },
  },
  corn_healthy: {
    cause: {
      bn: "ভুট্টা পাতায় রোগের লক্ষণ নেই।",
      en: "No disease symptoms on the corn leaf.",
    },
    treatment: {
      bn: [
        "সুষম সার ও সঞ্চয়স্থলে ভালো বায়ুচলাচল রাখুন",
        "মাঠ পর্যবেক্ষণ চালিয়ে যান",
      ],
      en: [
        "Maintain balanced nutrition and irrigation",
        "Continue field scouting",
      ],
    },
    pesticide: {
      bn: "প্রয়োজন নেই",
      en: "Not required",
    },
  },
  rice_bacterial_leaf_blight: {
    cause: {
      bn: "Xanthomonas oryzae pv. oryzae ব্যাকটেরিয়া। বর্ষা ও উচ্চ আর্দ্রতায় ছড়ায়।",
      en: "Xanthomonas oryzae pv. oryzae bacteria. Spreads in rainy, humid conditions.",
    },
    treatment: {
      bn: [
        "আক্রান্ত গাছ আলাদা করুন",
        "সেচ পানির প্রবাহ নিয়ন্ত্রণ করুন",
        "প্রতিরোধী ধান জাত ব্যবহার করুন",
      ],
      en: [
        "Remove infected plants",
        "Regulate irrigation water flow",
        "Use BLB-resistant rice varieties",
      ],
    },
    pesticide: {
      bn: "স্ট্রেপ্টোমাইসিন সালফেট + টেরাসাইক্লিন — DAET অনুযায়ী",
      en: "Streptomycin sulfate + tetracycline per extension guidelines",
    },
  },
  rice_brown_spot: {
    cause: {
      bn: "Cochliobolus miyabeanus ছত্রাক। খরা-প্রাথমিক stress-এ বেশি দেখা যায়।",
      en: "Cochliobolus miyabeanus fungus. Worse under drought stress.",
    },
    treatment: {
      bn: [
        "balanced সার প্রয়োগ করুন (বিশেষ করে সিলিকন ও পটাশ)",
        "পানি সঠিকভাবে ব্যবস্থাপনা করুন",
        "আক্রান্ত পাতা সংগ্রহ করুন",
      ],
      en: [
        "Apply balanced fertilizer (especially silicon and potassium)",
        "Manage water properly",
        "Remove infected leaves",
      ],
    },
    pesticide: {
      bn: "ইপোকনাজল — ১ মিলি/লিটার, ১০–১৪ দিন পর পর",
      en: "Epoxiconazole — 1 ml/L, repeat every 10–14 days",
    },
  },
  rice_leaf_blast: {
    cause: {
      bn: "ছত্রাক Magnaporthe oryzae দ্বারা সৃষ্ট। আর্দ্র ও ঠান্ডা আবহাওয়ায় ছড়ায়।",
      en: "Caused by the fungus Magnaporthe oryzae. Spreads in humid, cool weather.",
    },
    treatment: {
      bn: [
        "আক্রান্ত গাছ আলাদা করুন এবং পুড়িয়ে ফেলুন",
        "সেচ কমিয়ে মাঠে ভেজা ভাব রাখবেন না",
        "ভবিষ্যতে প্রতিরোধী জাত ব্যবহার করুন",
      ],
      en: [
        "Remove and burn infected plants",
        "Reduce irrigation and avoid standing water",
        "Use resistant varieties in future seasons",
      ],
    },
    pesticide: {
      bn: "ট্রাইসাইক্লাজল ৭৫% WP — ০.৬ গ্রাম/লিটার, ৭ দিন পর আবার",
      en: "Tricyclazole 75% WP — 0.6 g/L, repeat after 7 days",
    },
  },
  rice_leaf_scald: {
    cause: {
      bn: "Microdochium oryzae ছত্রাক। পাতার ধারে পানি-ভেজা lesion দেখা যায়।",
      en: "Microdochium oryzae fungus. Water-soaked lesions along leaf margins.",
    },
    treatment: {
      bn: [
        "আক্রান্ত পাতা সরিয়ে ফেলুন",
        "অতিরিক্ত nitrogen সার দেবেন না",
        "ভালো drainage নিশ্চিত করুন",
      ],
      en: [
        "Remove infected leaves",
        "Avoid excess nitrogen fertilizer",
        "Ensure good field drainage",
      ],
    },
    pesticide: {
      bn: "কার্বেন্ডাজিম — ১ গ্রাম/লিটার",
      en: "Carbendazim — 1 g/L",
    },
  },
  rice_healthy: {
    cause: {
      bn: "ধান পাতায় রোগের লক্ষণ পাওয়া যায়নি।",
      en: "No disease symptoms detected on the rice leaf.",
    },
    treatment: {
      bn: [
        "সঠিক সেচ ও balanced সার বজায় রাখুন",
        "মাঠ পর্যবেক্ষণ চালিয়ে যান",
      ],
      en: [
        "Maintain proper irrigation and balanced fertilizer",
        "Continue regular field monitoring",
      ],
    },
    pesticide: {
      bn: "প্রয়োজন নেই",
      en: "Not required",
    },
  },
  rice_sheath_blight: {
    cause: {
      bn: "Rhizoctonia solani ছত্রাক। ঘন চাষ ও উচ্চ আর্দ্রতায় পাতার খোলে ছড়ায়।",
      en: "Rhizoctonia solani fungus. Spreads on sheaths in dense, humid stands.",
    },
    treatment: {
      bn: [
        "সারি ও গাছের ঘনত্ব কমান",
        "অতিরিক্ত নাইট্রোজেন সার এড়িয়ে চলুন",
        "আক্রান্ত খোল/পাতা সরিয়ে ফেলুন",
      ],
      en: [
        "Reduce plant density / overcrowding",
        "Avoid excess nitrogen fertilizer",
        "Remove infected sheaths and leaves",
      ],
    },
    pesticide: {
      bn: "হেক্সাকোনাজল বা ভ্যালিডামাইসিন — লেবেল অনুযায়ী",
      en: "Hexaconazole or validamycin — follow label rates",
    },
  },
  rice_false_smut: {
    cause: {
      bn: "Ustilaginoidea virens ছত্রাক। ফুল আসার সময় আর্দ্র আবহাওয়ায় বেশি হয়।",
      en: "Ustilaginoidea virens fungus. Common when flowering coincides with humid weather.",
    },
    treatment: {
      bn: [
        "পরিষ্কার বীজ ব্যবহার করুন",
        "ফুল আসার আগে প্রতিরোধমূলক স্প্রে বিবেচনা করুন",
        "আক্রান্ত শীষ সংগ্রহ করে ধ্বংস করুন",
      ],
      en: [
        "Use clean certified seed",
        "Consider preventive spray before flowering",
        "Remove and destroy infected panicles",
      ],
    },
    pesticide: {
      bn: "প্রোপিকোনাজল — ফুল আসার আগে লেবেল অনুযায়ী",
      en: "Propiconazole — before flowering per label",
    },
  },

  // —— Onion (পেঁয়াজ) ——
  onion_purple_blotch: {
    cause: {
      bn: "Alternaria porri ছত্রাক। পাতায় বেগুনি-বাদামি ডিম্বাকার দাগ; আর্দ্র আবহাওয়ায় ছড়ায়।",
      en: "Alternaria porri fungus. Purple-brown oval lesions on leaves; spreads in humid weather.",
    },
    treatment: {
      bn: [
        "আক্রান্ত পাতা কেটে সরিয়ে ফেলুন",
        "সকালে সেচ দিন যাতে পাতা দ্রুত শুকায়",
        "ফসল পরবর্তী অবশিষ্টাংশ পরিষ্কার করুন",
      ],
      en: [
        "Cut and remove infected leaves",
        "Irrigate in the morning so foliage dries quickly",
        "Clear crop debris after harvest",
      ],
    },
    pesticide: {
      bn: "ম্যানকোজেব ৭৫% WP — ২ গ্রাম/লিটার, ৭–১০ দিন পর পর",
      en: "Mancozeb 75% WP — 2 g/L every 7–10 days",
    },
  },
  onion_downy_mildew: {
    cause: {
      bn: "Peronospora destructor ছত্রাক-সদৃশ রোগজীবাণু। ঠান্ডা-আর্দ্র রাতে পাতায় সাদা পাউডার দেখা যায়।",
      en: "Peronospora destructor. Pale leaves with downy growth in cool, wet nights.",
    },
    treatment: {
      bn: [
        "ঘন চাষ এড়িয়ে বায়ুচলাচল বাড়ান",
        "রাতের ভেজা পাতা কমাতে সেচ সময় ঠিক করুন",
        "আক্রান্ত গাছ আলাদা করুন",
      ],
      en: [
        "Avoid overcrowding; improve airflow",
        "Time irrigation to reduce overnight wet leaves",
        "Rogue heavily infected plants",
      ],
    },
    pesticide: {
      bn: "মেটালাক্সিল + ম্যানকোজেব — লেবেল অনুযায়ী",
      en: "Metalaxyl + mancozeb mix — follow label",
    },
  },
  onion_basal_rot: {
    cause: {
      bn: "Fusarium ছত্রাক। গোড়া পচে গাছ হলুদ হয়ে মরে; ভেজা মাটিতে বেশি।",
      en: "Fusarium basal/neck rot. Soft rotting base, yellowing; worse in wet soils.",
    },
    treatment: {
      bn: [
        "ভালো নিষ্কাশন নিশ্চিত করুন",
        "আক্রান্ত গাছ তুলে ধ্বংস করুন",
        "একই জমিতে পরপর পেঁয়াজ চাষ এড়িয়ে চলুন",
      ],
      en: [
        "Improve drainage",
        "Uproot and destroy infected plants",
        "Rotate away from alliums on the same plot",
      ],
    },
    pesticide: {
      bn: "বীজ/সেট ট্রিটমেন্ট (কার্বেন্ডাজিম) — স্থানীয় পরামর্শ অনুযায়ী",
      en: "Seed/set treatment (carbendazim) per local extension advice",
    },
  },
  onion_stemphylium_blight: {
    cause: {
      bn: "Stemphylium vesicarium ছত্রাক। পাতায় বাদামি tip burn ও elongated দাগ।",
      en: "Stemphylium vesicarium. Brown tip burn and elongated leaf lesions.",
    },
    treatment: {
      bn: [
        "আক্রান্ত পাতা ছাঁটাই করুন",
        "পটাশ সার ভারসাম্য রাখুন",
        "পাতায় পানি জমতে দেবেন না",
      ],
      en: [
        "Prune infected leaf tips",
        "Keep potassium nutrition balanced",
        "Avoid prolonged leaf wetness",
      ],
    },
    pesticide: {
      bn: "অ্যাজোক্সিস্ট্রোবিন বা ডিফেনোকোনাজল — লেবেল অনুযায়ী ঘুরিয়ে ব্যবহার",
      en: "Azoxystrobin or difenoconazole — rotate per label",
    },
  },
  onion_thrips: {
    cause: {
      bn: "Thrips tabaci পোকা। পাতায় রুপালি দাগ/র্যাশ; শুষ্ক গরম আবহাওয়ায় বেশি।",
      en: "Thrips tabaci. Silvery stippling on leaves; worse in hot, dry weather.",
    },
    treatment: {
      bn: [
        "নীল স্টিকি ট্র্যাপ ব্যবহার করুন",
        "আগাছা পরিষ্কার রাখুন",
        "প্রয়োজনে নিম তেল/সাবান স্প্রে দিয়ে শুরু করুন",
      ],
      en: [
        "Use blue sticky traps",
        "Keep weeds down around the bed",
        "Start with neem oil or insecticidal soap when possible",
      ],
    },
    pesticide: {
      bn: "স্পিনোসাড বা ইমামেকটিন — থ্রিপসের জন্য লেবেল অনুযায়ী",
      en: "Spinosad or emamectin — for thrips per label",
    },
  },
  onion_healthy: {
    cause: {
      bn: "পেঁয়াজ পাতায় রোগ বা পোকার স্পষ্ট লক্ষণ পাওয়া যায়নি।",
      en: "No clear disease or pest symptoms detected on the onion.",
    },
    treatment: {
      bn: [
        "নিয়মিত সেচ ও সার ব্যবস্থাপনা চালিয়ে যান",
        "সপ্তাহে একবার মাঠ পরিদর্শন করুন",
      ],
      en: [
        "Continue regular irrigation and nutrition",
        "Scout the field weekly",
      ],
    },
    pesticide: {
      bn: "প্রয়োজন নেই",
      en: "Not required",
    },
  },

  // —— Chili / মরিচ ——
  chili_anthracnose: {
    cause: {
      bn: "Colletotrichum ছত্রাক। ফলে গোলাকার কালো/বাদামি পচা দাগ; ভেজা আবহাওয়ায় ছড়ায়।",
      en: "Colletotrichum fungus. Circular sunken fruit spots; spreads in wet weather.",
    },
    treatment: {
      bn: [
        "আক্রান্ত ফল তুলে ধ্বংস করুন",
        "মাটিতে পড়ে থাকা ফল পরিষ্কার করুন",
        "ফল ছাঁটার সময় ক্ষত এড়িয়ে চলুন",
      ],
      en: [
        "Pick and destroy infected fruit",
        "Clear fallen fruit from the soil",
        "Avoid wounding fruit during harvest",
      ],
    },
    pesticide: {
      bn: "অ্যাজোক্সিস্ট্রোবিন বা কপার অক্সিক্লোরাইড — লেবেল অনুযায়ী",
      en: "Azoxystrobin or copper oxychloride — follow label",
    },
  },
  chili_bacterial_leaf_spot: {
    cause: {
      bn: "Xanthomonas ব্যাকটেরিয়া। পাতায় পানি-ভেজা দাগ যা পরে বাদামি হয়ে যায়।",
      en: "Xanthomonas bacteria. Water-soaked leaf spots that turn brown.",
    },
    treatment: {
      bn: [
        "আক্রান্ত পাতা সরিয়ে ফেলুন",
        "পাতায় সেচের পানি পড়া এড়িয়ে চলুন",
        "রোগমুক্ত চারা ব্যবহার করুন",
      ],
      en: [
        "Remove infected leaves",
        "Avoid overhead irrigation on foliage",
        "Use clean disease-free seedlings",
      ],
    },
    pesticide: {
      bn: "কপার হাইড্রোক্সাইড — ২–২.৫ গ্রাম/লিটার",
      en: "Copper hydroxide — 2–2.5 g/L",
    },
  },
  chili_leaf_curl: {
    cause: {
      bn: "Begomovirus (সাদা মাছি বাহিত)। পাতা কুঁকড়ে যায়, গাছ বামন হয়।",
      en: "Begomovirus (whitefly-vectored). Curled leaves and stunted plants.",
    },
    treatment: {
      bn: [
        "সাদা মাছি নিয়ন্ত্রণ করুন (হলুদ স্টিকি ট্র্যাপ)",
        "আক্রান্ত গাছ তুলে ফেলুন",
        "প্রতিরোধী জাত ও নেট হাউস চারা বিবেচনা করুন",
      ],
      en: [
        "Manage whiteflies (yellow sticky traps)",
        "Rogue infected plants early",
        "Prefer resistant varieties / net-house seedlings",
      ],
    },
    pesticide: {
      bn: "ইমিডাক্লোপ্রিড বা থায়ামেথক্সাম — বাহক নিয়ন্ত্রণে লেবেল অনুযায়ী",
      en: "Imidacloprid or thiamethoxam — for vector control per label",
    },
  },
  chili_mosaic: {
    cause: {
      bn: "মোজাইক ভাইরাস (প্রায়ই এফিড বাহিত)। পাতায় হলুদ-সবুজ মোজাইক দাগ।",
      en: "Mosaic viruses (often aphid-vectored). Mottled yellow-green leaf pattern.",
    },
    treatment: {
      bn: [
        "এফিড নিয়ন্ত্রণ করুন",
        "আক্রান্ত গাছ সরিয়ে ফেলুন",
        "হাত দিয়ে কাজের আগে সরঞ্জাম পরিষ্কার করুন",
      ],
      en: [
        "Control aphids",
        "Remove infected plants",
        "Sanitize tools between plants",
      ],
    },
    pesticide: {
      bn: "সাবান/নিম স্প্রে দিয়ে এফিড কমান — ভাইরাসের ওষুধ নেই",
      en: "Reduce aphids with soap/neem sprays — no cure for the virus itself",
    },
  },
  chili_powdery_mildew: {
    cause: {
      bn: "Leveillula / Oidiopsis ছত্রাক। পাতার নিচে সাদা পাউডারি আবরণ।",
      en: "Leveillula/Oidiopsis fungus. White powdery growth, often under leaves.",
    },
    treatment: {
      bn: [
        "ঘন চাষ কমিয়ে বায়ুচলাচল বাড়ান",
        "আক্রান্ত পাতা ছাঁটাই করুন",
        "অতিরিক্ত নাইট্রোজেন এড়িয়ে চলুন",
      ],
      en: [
        "Improve airflow; reduce overcrowding",
        "Prune heavily infected leaves",
        "Avoid excess nitrogen",
      ],
    },
    pesticide: {
      bn: "সালফার বা ক্রেসোক্সিম-মিথিল — লেবেল অনুযায়ী",
      en: "Sulfur or kresoxim-methyl — follow label",
    },
  },
  chili_thrips_mites: {
    cause: {
      bn: "থ্রিপস ও মাইট। পাতা কুঁচকে যায়, রুপালি/ব্রোঞ্জ দাগ; ফুল ঝরে যেতে পারে।",
      en: "Thrips and mites. Curling, silvering/bronze stippling; flower drop possible.",
    },
    treatment: {
      bn: [
        "নীল/হলুদ স্টিকি ট্র্যাপ লাগান",
        "গাছের নিচের পাতা পরিষ্কার রাখুন",
        "প্রথমে নিম তেল বা সাবান স্প্রে ব্যবহার করুন",
      ],
      en: [
        "Install blue/yellow sticky traps",
        "Keep lower canopy clean",
        "Start with neem oil or insecticidal soap",
      ],
    },
    pesticide: {
      bn: "স্পিরোমেসিফেন (মাইট) / স্পিনোসাড (থ্রিপস) — ঘুরিয়ে ব্যবহার",
      en: "Spiromesifen (mites) / spinosad (thrips) — rotate modes of action",
    },
  },
  chili_healthy: {
    cause: {
      bn: "মরিচ পাতা/ফলে রোগের স্পষ্ট লক্ষণ পাওয়া যায়নি।",
      en: "No clear disease symptoms detected on the chili plant.",
    },
    treatment: {
      bn: [
        "নিয়মিত সেচ ও সার বজায় রাখুন",
        "সাদা মাছি ও থ্রিপসের জন্য ফাঁদ পর্যবেক্ষণ করুন",
      ],
      en: [
        "Keep irrigation and nutrition steady",
        "Monitor traps for whitefly and thrips",
      ],
    },
    pesticide: {
      bn: "প্রয়োজন নেই",
      en: "Not required",
    },
  },
};

export const LOW_CONFIDENCE_THRESHOLD = 60;

export function buildAnalysisResult(
  slug: string,
  diseaseEn: string,
  diseaseBn: string,
  confidence: number,
): DiseaseAnalysisResult {
  const knowledge = DISEASE_KNOWLEDGE[slug];

  if (!knowledge) {
    return {
      diseaseName: { bn: diseaseBn, en: diseaseEn },
      confidence,
      cause: {
        bn: "এই রোগের বিস্তারিত তথ্য এখনো যোগ করা হয়নি। কৃষি কর্মকর্তার পরামর্শ নিন।",
        en: "Detailed guidance for this disease is not yet available. Consult an agriculture officer.",
      },
      treatment: {
        bn: ["স্থানীয় কৃষি কর্মকর্তার সাথে যোগাযোগ করুন"],
        en: ["Contact your local agriculture officer"],
      },
      pesticide: {
        bn: "কৃষি extension office থেকে সঠিক কীটনাশক নির্ধারণ করুন",
        en: "Confirm appropriate pesticide with your extension office",
      },
    };
  }

  return {
    diseaseName: { bn: diseaseBn, en: diseaseEn },
    confidence,
    cause: knowledge.cause,
    treatment: knowledge.treatment,
    pesticide: knowledge.pesticide,
  };
}

export function appendLowConfidenceNotice(
  result: DiseaseAnalysisResult,
  isLowConfidence: boolean,
): DiseaseAnalysisResult {
  if (!isLowConfidence) return result;

  return {
    ...result,
    cause: {
      bn: `${result.cause.bn}\n\nনির্ভরযোগ্যতা ${result.confidence}% — নিশ্চিত হতে কৃষি কর্মকর্তার পরামর্শ নিন।`,
      en: `${result.cause.en}\n\nConfidence is ${result.confidence}% — consult an agriculture officer to confirm.`,
    },
  };
}
