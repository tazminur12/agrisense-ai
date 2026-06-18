export type MessageRole = "user" | "assistant";
export type MessageFeedback = "up" | "down" | null;

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  imageUrl?: string;
  timestamp: string;
  feedback?: MessageFeedback;
}

export interface ChatThread {
  id: string;
  title: string;
  messages: ChatMessage[];
  updatedAt: string;
}

function daysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

export const mockThreads: ChatThread[] = [
  {
    id: "thread-1",
    title: "ধানে হলুদ দাগ",
    updatedAt: daysAgo(0),
    messages: [
      {
        id: "m-1",
        role: "user",
        content: "আমার ধান গাছে হলুদ দাগ দেখা যাচ্ছে, কী করব?",
        timestamp: daysAgo(0),
      },
      {
        id: "m-2",
        role: "assistant",
        content:
          "হলুদ দাগ সাধারণত পুষ্টি ঘাটতি (বিশেষ করে নাইট্রোজেন) বা ব্লাস্ট রোগের লক্ষণ হতে পারে। প্রথমে মাটি পরীক্ষা করুন। আর্দ্রতা বেশি থাকলে সেচ কমান। ছত্রাকনাশক প্রয়োগের আগে স্থানীয় কৃষি কর্মকর্তার পরামর্শ নিন।",
        timestamp: daysAgo(0),
      },
    ],
  },
  {
    id: "thread-2",
    title: "টমেটো সার পরামর্শ",
    updatedAt: daysAgo(2),
    messages: [
      {
        id: "m-3",
        role: "user",
        content: "টমেটো চাষে কখন সার দেওয়া ভালো?",
        timestamp: daysAgo(2),
      },
      {
        id: "m-4",
        role: "assistant",
        content:
          "টমেটোর জন্য রোপণের ১৫-২০ দিন পর প্রথম সার (ইউরিয়া + টিএসপি) দিন। ফুল আসার সময় পটাশ সার দিন। সার দেওয়ার পর সেচ দিন।",
        timestamp: daysAgo(2),
      },
    ],
  },
];

export const MOCK_RESPONSES: Record<string, string> = {
  default:
    "আপনার প্রশ্নের জন্য ধন্যবাদ। আমি কৃষি বিষয়ে সহায়তা করতে প্রস্তুত। আরও বিস্তারিত জানালে ভালো পরামর্শ দিতে পারব।",
  pest: "পোকার আক্রমণ দেখা দিলে প্রথমে আক্রান্ত পাতা সংগ্রহ করে পুড়িয়ে ফেলুন। জৈব কীটনাশক বা নিম তেল স্প্রে করতে পারেন। নিয়মিত পর্যবেক্ষণ চালিয়ে যান।",
  crop: "এই মৌসুমে ধান, ভুট্টা বা সবজি লাভজনক হতে পারে — আপনার মাটি ও বাজার দাম বিবেচনা করুন। স্থানীয় কৃষি অফিস থেকে মৌসুমি ফসল তালিকা নিন।",
  fertilizer:
    "সার দেওয়ার সর্বোত্তম সময়: সকাল বা সন্ধ্যায়, যখন রোদ কম। মাটি আর্দ্র থাকলে সার দিন। বৃষ্টির আগে সার প্রয়োগ এড়িয়ে চলুন।",
  weather:
    "আপনার এলাকার আবহাওয়া পর্যবেক্ষণ করুন। ভারী বৃষ্টির পূর্বাভাস থাকলে সেচ ও কীটনাশক স্থগিত রাখুন। খরা হলে সেচ পরিকল্পনা করুন।",
  image:
    "আপনার পাঠানো ছবি বিশ্লেষণ করে দেখছি — এতে পোকামাকড় বা রোগের লক্ষণ থাকতে পারে। বিস্তারিত রোগ নির্ণয়ের জন্য রোগ নির্ণয় পেজে আরও সঠিক বিশ্লেষণ পাবেন।",
};

export function generateThreadTitle(firstMessage: string): string {
  const trimmed = firstMessage.trim();
  if (trimmed.length <= 28) return trimmed;
  return `${trimmed.slice(0, 28)}…`;
}

export async function simulateAiResponse(
  userMessage: string,
  hasImage: boolean
): Promise<string> {
  await new Promise((r) => setTimeout(r, 1200 + Math.random() * 800));

  if (hasImage) return MOCK_RESPONSES.image;

  const lower = userMessage.toLowerCase();
  if (lower.includes("পোকা") || lower.includes("pest")) return MOCK_RESPONSES.pest;
  if (lower.includes("ফসল") || lower.includes("crop") || lower.includes("লাগান"))
    return MOCK_RESPONSES.crop;
  if (lower.includes("সার") || lower.includes("fertilizer"))
    return MOCK_RESPONSES.fertilizer;
  if (lower.includes("আবহাওয়া") || lower.includes("weather"))
    return MOCK_RESPONSES.weather;

  return MOCK_RESPONSES.default;
}

export function createThread(): ChatThread {
  return {
    id: `thread-${Date.now()}`,
    title: "",
    messages: [],
    updatedAt: new Date().toISOString(),
  };
}

export function createMessage(
  role: MessageRole,
  content: string,
  imageUrl?: string
): ChatMessage {
  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    role,
    content,
    imageUrl,
    timestamp: new Date().toISOString(),
    feedback: null,
  };
}
