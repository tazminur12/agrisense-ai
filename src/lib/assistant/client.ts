import type {
  ChatMessage,
  ChatThread,
  MessageFeedback,
} from "@/components/ai-assistant/chat-data";
import { isSupabaseConfigured } from "@/lib/platform-demo";

export async function fetchConversationsFromApi(): Promise<ChatThread[]> {
  if (!isSupabaseConfigured()) return [];

  const response = await fetch("/api/assistant/conversations", {
    credentials: "same-origin",
  });
  if (!response.ok) return [];

  const data = (await response.json()) as { conversations?: ChatThread[] };
  return data.conversations ?? [];
}

export async function fetchConversationFromApi(
  id: string
): Promise<ChatThread | null> {
  if (!isSupabaseConfigured()) return null;

  const response = await fetch(`/api/assistant/conversations/${id}`, {
    credentials: "same-origin",
  });
  if (!response.ok) return null;

  const data = (await response.json()) as { conversation?: ChatThread };
  return data.conversation ?? null;
}

export async function createConversationOnApi(): Promise<ChatThread | null> {
  if (!isSupabaseConfigured()) return null;

  const response = await fetch("/api/assistant/conversations", {
    method: "POST",
    credentials: "same-origin",
  });
  if (!response.ok) return null;

  const data = (await response.json()) as { conversation?: ChatThread };
  return data.conversation ?? null;
}

export async function deleteConversationOnApi(id: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;

  const response = await fetch(`/api/assistant/conversations/${id}`, {
    method: "DELETE",
    credentials: "same-origin",
  });
  return response.ok;
}

export async function sendAssistantMessageOnApi(input: {
  conversationId?: string | null;
  message: string;
  lang: "bn" | "en";
  imageFile?: File | null;
}): Promise<{
  conversationId: string;
  title: string;
  userMessage: ChatMessage;
  assistantMessage: ChatMessage;
} | null> {
  if (!isSupabaseConfigured()) return null;

  const form = new FormData();
  if (input.conversationId) form.append("conversationId", input.conversationId);
  form.append("message", input.message);
  form.append("lang", input.lang);
  if (input.imageFile) form.append("image", input.imageFile);

  const response = await fetch("/api/assistant/chat", {
    method: "POST",
    body: form,
    credentials: "same-origin",
  });

  if (!response.ok) return null;

  return (await response.json()) as {
    conversationId: string;
    title: string;
    userMessage: ChatMessage;
    assistantMessage: ChatMessage;
  };
}

export async function setMessageFeedbackOnApi(
  messageId: string,
  feedback: MessageFeedback
): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;

  const response = await fetch(`/api/assistant/messages/${messageId}/feedback`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify({ feedback }),
  });
  return response.ok;
}
