import type {
  ChatCompletionContentPart,
  ChatCompletionMessageParam,
} from "openai/resources/chat/completions";
import { getOpenAIClient } from "@/lib/assistant/openai";
import {
  OPENAI_CHAT_MODEL,
  OPENAI_VISION_MODEL,
  buildAgriSenseSystemPrompt,
} from "@/lib/assistant/prompt";

type HistoryMessage = {
  role: string;
  content: string;
  imageUrl?: string | null;
};

function buildUserContent(
  text: string,
  imageUrl?: string | null
): string | ChatCompletionContentPart[] {
  if (!imageUrl) return text;

  return [
    {
      type: "text",
      text: text || "Please analyze this crop/plant image and advise.",
    },
    {
      type: "image_url",
      image_url: { url: imageUrl, detail: "high" },
    },
  ];
}

export async function generateAssistantReply(input: {
  lang: "bn" | "en";
  history: HistoryMessage[];
  userText: string;
  imageUrl?: string | null;
}): Promise<string> {
  const client = getOpenAIClient();
  const hasImage = Boolean(input.imageUrl);
  const model = hasImage ? OPENAI_VISION_MODEL : OPENAI_CHAT_MODEL;

  const messages: ChatCompletionMessageParam[] = [
    {
      role: "system",
      content: buildAgriSenseSystemPrompt(input.lang),
    },
  ];

  for (const item of input.history) {
    if (item.role === "assistant") {
      messages.push({
        role: "assistant",
        content: item.content,
      });
      continue;
    }

    if (item.role === "user") {
      messages.push({
        role: "user",
        content: buildUserContent(item.content, item.imageUrl),
      });
    }
  }

  messages.push({
    role: "user",
    content: buildUserContent(input.userText, input.imageUrl),
  });

  const completion = await client.chat.completions.create({
    model,
    temperature: 0.35,
    max_tokens: 1100,
    messages,
  });

  const reply = completion.choices[0]?.message?.content?.trim();
  if (!reply) {
    throw new Error("empty_assistant_reply");
  }
  return reply;
}

export function generateConversationTitle(firstMessage: string): string {
  const trimmed = firstMessage.trim().replace(/\s+/g, " ");
  if (!trimmed) return "New chat";
  if (trimmed.length <= 36) return trimmed;
  return `${trimmed.slice(0, 36)}…`;
}
