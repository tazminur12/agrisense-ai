export interface BilingualText {
  bn: string;
  en: string;
}

export interface DiseaseAnalysisResult {
  diseaseName: BilingualText;
  confidence: number;
  cause: BilingualText;
  treatment: { bn: string[]; en: string[] };
  pesticide: BilingualText;
}

export interface MockCrop {
  id: string;
  nameBn: string;
  nameEn: string;
}

export interface MockFarm {
  id: string;
  nameBn: string;
  nameEn: string;
  crops: MockCrop[];
}

export interface DiseaseHistoryReport extends DiseaseAnalysisResult {
  id: string;
  imageUrl: string;
  farmId: string;
  farmNameBn: string;
  farmNameEn: string;
  cropId: string;
  cropNameBn: string;
  cropNameEn: string;
  detectedAt: string;
}

function daysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

export const ALL_CROPS: MockCrop[] = [
  { id: "crop-1",  nameBn: "ধান (বোরো)",   nameEn: "Rice (Boro)" },
  { id: "crop-1b", nameBn: "ধান (আমন)",    nameEn: "Rice (Aman)" },
  { id: "crop-1c", nameBn: "ধান (আউশ)",    nameEn: "Rice (Aus)" },
  { id: "crop-2",  nameBn: "ভুট্টা",        nameEn: "Corn" },
  { id: "crop-3",  nameBn: "টমেটো",         nameEn: "Tomato" },
  { id: "crop-4",  nameBn: "আলু",           nameEn: "Potato" },
  { id: "crop-5",  nameBn: "পেঁয়াজ",       nameEn: "Onion" },
  { id: "crop-6",  nameBn: "মরিচ",          nameEn: "Chili" },
  { id: "crop-7",  nameBn: "বেগুন",         nameEn: "Brinjal" },
  { id: "crop-8",  nameBn: "শসা",           nameEn: "Cucumber" },
  { id: "crop-9",  nameBn: "কুমড়া",        nameEn: "Pumpkin" },
  { id: "crop-10", nameBn: "মিষ্টিকুমড়া", nameEn: "Sweet Gourd" },
  { id: "crop-11", nameBn: "ঢেঁড়স",        nameEn: "Okra" },
  { id: "crop-12", nameBn: "পাট",           nameEn: "Jute" },
  { id: "crop-13", nameBn: "সরিষা",         nameEn: "Mustard" },
  { id: "crop-14", nameBn: "গম",            nameEn: "Wheat" },
  { id: "crop-15", nameBn: "মসুর ডাল",     nameEn: "Lentil" },
  { id: "crop-16", nameBn: "ছোলা",          nameEn: "Chickpea" },
  { id: "crop-17", nameBn: "আখ",            nameEn: "Sugarcane" },
  { id: "crop-18", nameBn: "কলা",           nameEn: "Banana" },
  { id: "crop-19", nameBn: "পেঁপে",         nameEn: "Papaya" },
  { id: "crop-20", nameBn: "আম",            nameEn: "Mango" },
];

export const mockFarms: MockFarm[] = [
  {
    id: "farm-1",
    nameBn: "উত্তর মাঠ",
    nameEn: "North Field",
    crops: [
      { id: "crop-1",  nameBn: "ধান (বোরো)", nameEn: "Rice (Boro)" },
      { id: "crop-1b", nameBn: "ধান (আমন)",  nameEn: "Rice (Aman)" },
      { id: "crop-1c", nameBn: "ধান (আউশ)",  nameEn: "Rice (Aus)" },
      { id: "crop-2",  nameBn: "ভুট্টা",      nameEn: "Corn" },
      { id: "crop-14", nameBn: "গম",          nameEn: "Wheat" },
      { id: "crop-12", nameBn: "পাট",         nameEn: "Jute" },
    ],
  },
  {
    id: "farm-2",
    nameBn: "দক্ষিণ বাগান",
    nameEn: "South Garden",
    crops: [
      { id: "crop-3",  nameBn: "টমেটো",   nameEn: "Tomato" },
      { id: "crop-4",  nameBn: "আলু",     nameEn: "Potato" },
      { id: "crop-6",  nameBn: "মরিচ",    nameEn: "Chili" },
      { id: "crop-7",  nameBn: "বেগুন",   nameEn: "Brinjal" },
      { id: "crop-8",  nameBn: "শসা",     nameEn: "Cucumber" },
      { id: "crop-11", nameBn: "ঢেঁড়স",  nameEn: "Okra" },
    ],
  },
  {
    id: "farm-3",
    nameBn: "পশ্চিম প্লট",
    nameEn: "West Plot",
    crops: [
      { id: "crop-5",  nameBn: "পেঁয়াজ",    nameEn: "Onion" },
      { id: "crop-6",  nameBn: "মরিচ",       nameEn: "Chili" },
      { id: "crop-13", nameBn: "সরিষা",      nameEn: "Mustard" },
      { id: "crop-15", nameBn: "মসুর ডাল",  nameEn: "Lentil" },
      { id: "crop-16", nameBn: "ছোলা",       nameEn: "Chickpea" },
    ],
  },
  {
    id: "farm-4",
    nameBn: "পূর্ব বাগান",
    nameEn: "East Garden",
    crops: [
      { id: "crop-18", nameBn: "কলা",   nameEn: "Banana" },
      { id: "crop-19", nameBn: "পেঁপে", nameEn: "Papaya" },
      { id: "crop-20", nameBn: "আম",    nameEn: "Mango" },
      { id: "crop-9",  nameBn: "কুমড়া", nameEn: "Pumpkin" },
    ],
  },
];

export const mockAnalysisResult: DiseaseAnalysisResult = {
  diseaseName: { bn: "ধানের ব্লাস্ট", en: "Rice Blast" },
  confidence: 87,
  cause: {
    bn: "ছত্রাক Magnaporthe oryzae দ্বারা সৃষ্ট। আর্দ্র ও ঠান্ডা আবহাওয়ায় ছড়ায়। ঘন সেচ ও অতিরিক্ত নাইট্রোজেন এই রোগ বাড়ায়।",
    en: "Caused by the fungus Magnaporthe oryzae. Spreads in humid, cool weather. Dense irrigation and excess nitrogen increase severity.",
  },
  treatment: {
    bn: [
      "আক্রান্ত গাছ আলাদা করুন এবং পুড়িয়ে ফেলুন",
      "সেচ কমিয়ে মাঠে ভেজা ভাব রাখবেন না",
      "ট্রাইসাইক্লাজল (০.১%) স্প্রে করুন — ৭ দিন পর আবার",
      "ভবিষ্যতে প্রতিরোধী জাত ব্যবহার করুন",
    ],
    en: [
      "Remove and burn infected plants",
      "Reduce irrigation and avoid standing water in the field",
      "Spray Tricyclazole (0.1%) — repeat after 7 days",
      "Use resistant varieties in future seasons",
    ],
  },
  pesticide: {
    bn: "ট্রাইসাইকাজল ৭৫% WP — ০.৬ গ্রাম/লিটার পানিতে মিশিয়ে স্প্রে করুন। সুরক্ষামূলক সরঞ্জাম পরিধান করুন।",
    en: "Tricyclazole 75% WP — mix 0.6 g per liter of water and spray. Wear protective equipment.",
  },
};

export const mockHistoryReports: DiseaseHistoryReport[] = [
  {
    id: "hist-1",
    imageUrl:
      "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=120&h=120&fit=crop",
    farmId: "farm-1",
    farmNameBn: "উত্তর মাঠ",
    farmNameEn: "North Field",
    cropId: "crop-1",
    cropNameBn: "ধান (বোরো)",
    cropNameEn: "Rice (Boro)",
    detectedAt: daysAgo(2),
    ...mockAnalysisResult,
    confidence: 94,
    diseaseName: { bn: "ধানের ব্লাস্ট", en: "Rice Blast" },
  },
  {
    id: "hist-2",
    imageUrl:
      "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=120&h=120&fit=crop",
    farmId: "farm-2",
    farmNameBn: "দক্ষিণ বাগান",
    farmNameEn: "South Garden",
    cropId: "crop-4",
    cropNameBn: "আলু",
    cropNameEn: "Potato",
    detectedAt: daysAgo(8),
    diseaseName: { bn: "আলুর আর্লি ব্লাইট", en: "Potato Early Blight" },
    confidence: 72,
    cause: {
      bn: "Alternaria solani ছত্রাক। আর্দ্র আবহাওয়া ও পুরানো পাতায় সংক্রমণ শুরু হয়।",
      en: "Alternaria solani fungus. Infection starts on older leaves in humid conditions.",
    },
    treatment: {
      bn: [
        "আক্রান্ত পাতা সংগ্রহ করে পুড়িয়ে ফেলুন",
        "ম্যানকোজেব ২ গ্রাম/লিটার স্প্রে করুন",
        "সেচ ড্রিপ পদ্ধতিতে দিন",
      ],
      en: [
        "Collect and burn infected leaves",
        "Spray Mancozeb 2 g per liter",
        "Use drip irrigation",
      ],
    },
    pesticide: {
      bn: "ম্যানকোজেব ৭৫% WP — ২ গ্রাম/লিটার",
      en: "Mancozeb 75% WP — 2 g per liter",
    },
  },
  {
    id: "hist-3",
    imageUrl:
      "https://images.unsplash.com/photo-1594282290618-4fd182d240d3?w=120&h=120&fit=crop",
    farmId: "farm-2",
    farmNameBn: "দক্ষিণ বাগান",
    farmNameEn: "South Garden",
    cropId: "crop-3",
    cropNameBn: "টমেটো",
    cropNameEn: "Tomato",
    detectedAt: daysAgo(15),
    diseaseName: { bn: "টমেটোর ব্যাকটেরিয়াল উইল্ট", en: "Tomato Bacterial Wilt" },
    confidence: 45,
    cause: {
      bn: "Ralstonia solanacearum ব্যাকটেরিয়া। মাটি ও পানিতে দীর্ঘদিন বেঁচে থাকে।",
      en: "Ralstonia solanacearum bacteria. Persists in soil and water for long periods.",
    },
    treatment: {
      bn: [
        "আক্রান্ত গাছ তুলে ফেলুন",
        "মাটি সৌরায়ন করুন (প্লাস্টিক ঢেকে ৪ সপ্তাহ)",
        "পরবর্তী মৌসুমে টমেটো চাষ এড়িয়ে চলুন",
      ],
      en: [
        "Remove infected plants",
        "Solarize soil (cover with plastic for 4 weeks)",
        "Avoid tomato in the next season on this plot",
      ],
    },
    pesticide: {
      bn: "কপার অক্সিক্লোরাইড ৫০% WP — প্রতিরোধমূলক স্প্রে, ২ গ্রাম/লিটার",
      en: "Copper oxychloride 50% WP — preventive spray, 2 g per liter",
    },
  },
];
