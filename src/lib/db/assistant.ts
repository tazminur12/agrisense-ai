import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export type ConversationWithMessages = Prisma.ChatConversationGetPayload<{
  include: { messages: true };
}>;

export async function findConversationsByUser(userId: string) {
  return prisma.chatConversation.findMany({
    where: { userId },
    include: {
      messages: {
        orderBy: { createdAt: "asc" },
        take: 1,
      },
    },
    orderBy: { updatedAt: "desc" },
  });
}

export async function findConversationById(
  id: string,
  userId: string
): Promise<ConversationWithMessages | null> {
  return prisma.chatConversation.findFirst({
    where: { id, userId },
    include: {
      messages: { orderBy: { createdAt: "asc" } },
    },
  });
}

export async function createConversation(userId: string, title = "") {
  return prisma.chatConversation.create({
    data: { userId, title },
    include: {
      messages: { orderBy: { createdAt: "asc" } },
    },
  });
}

export async function deleteConversation(id: string, userId: string) {
  const result = await prisma.chatConversation.deleteMany({
    where: { id, userId },
  });
  if (result.count === 0) throw new Error("conversation_not_found");
}

export async function appendMessage(input: {
  conversationId: string;
  role: string;
  content: string;
  imageUrl?: string | null;
}) {
  return prisma.chatMessage.create({
    data: {
      conversationId: input.conversationId,
      role: input.role,
      content: input.content,
      imageUrl: input.imageUrl ?? null,
    },
  });
}

export async function touchConversation(id: string, title?: string) {
  return prisma.chatConversation.update({
    where: { id },
    data: {
      updatedAt: new Date(),
      ...(title !== undefined ? { title } : {}),
    },
  });
}

export async function updateMessageFeedback(
  messageId: string,
  userId: string,
  feedback: string | null
) {
  const message = await prisma.chatMessage.findFirst({
    where: {
      id: messageId,
      conversation: { userId },
    },
    select: { id: true },
  });
  if (!message) throw new Error("message_not_found");

  return prisma.chatMessage.update({
    where: { id: messageId },
    data: { feedback },
  });
}

export async function getRecentMessagesForContext(
  conversationId: string,
  limit = 20
) {
  const messages = await prisma.chatMessage.findMany({
    where: { conversationId },
    orderBy: { createdAt: "desc" },
    take: limit,
  });
  return messages.reverse();
}
