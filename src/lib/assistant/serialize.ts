import type { ChatMessage, ChatThread } from "@/components/ai-assistant/chat-data";
import type { ConversationWithMessages } from "@/lib/db/assistant";

type ConversationListItem = {
  id: string;
  title: string;
  updatedAt: Date;
  messages: { content: string; role: string }[];
};

export function serializeConversationListItem(
  conversation: ConversationListItem
): ChatThread {
  return {
    id: conversation.id,
    title: conversation.title || "",
    updatedAt: conversation.updatedAt.toISOString(),
    messages: conversation.messages.map((m, index) => ({
      id: `${conversation.id}-preview-${index}`,
      role: m.role as ChatMessage["role"],
      content: m.content,
      timestamp: conversation.updatedAt.toISOString(),
    })),
  };
}

export function serializeConversation(
  conversation: ConversationWithMessages
): ChatThread {
  return {
    id: conversation.id,
    title: conversation.title || "",
    updatedAt: conversation.updatedAt.toISOString(),
    messages: conversation.messages.map((m) => ({
      id: m.id,
      role: m.role as ChatMessage["role"],
      content: m.content,
      imageUrl: m.imageUrl ?? undefined,
      timestamp: m.createdAt.toISOString(),
      feedback: (m.feedback as ChatMessage["feedback"]) ?? null,
    })),
  };
}

export function serializeMessage(message: {
  id: string;
  role: string;
  content: string;
  imageUrl: string | null;
  feedback: string | null;
  createdAt: Date;
}): ChatMessage {
  return {
    id: message.id,
    role: message.role as ChatMessage["role"],
    content: message.content,
    imageUrl: message.imageUrl ?? undefined,
    timestamp: message.createdAt.toISOString(),
    feedback: (message.feedback as ChatMessage["feedback"]) ?? null,
  };
}
