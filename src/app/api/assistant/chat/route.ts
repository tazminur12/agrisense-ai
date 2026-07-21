import { NextResponse } from "next/server";
import { z } from "zod";
import {
  appendMessage,
  createConversation,
  findConversationById,
  getRecentMessagesForContext,
  touchConversation,
} from "@/lib/db/assistant";
import {
  generateAssistantReply,
  generateConversationTitle,
} from "@/lib/assistant/generate";
import { isOpenAIConfigured } from "@/lib/assistant/openai";
import { serializeMessage } from "@/lib/assistant/serialize";
import {
  isCloudinaryConfigured,
  uploadImageToCloudinary,
} from "@/lib/cloudinary";
import { requireAuthUserId } from "@/lib/auth/require-user";
import { isDatabaseConfigured } from "@/lib/prisma";
import { isSupabaseConfigured } from "@/lib/platform-demo";

const bodySchema = z.object({
  conversationId: z.string().uuid().optional().nullable(),
  message: z.string().max(4000).optional().default(""),
  lang: z.enum(["bn", "en"]).optional().default("bn"),
  imageUrl: z.string().url().optional().nullable(),
});

export async function POST(request: Request) {
  if (!isSupabaseConfigured() || !isDatabaseConfigured()) {
    return NextResponse.json({ error: "server_not_configured" }, { status: 503 });
  }

  if (!isOpenAIConfigured()) {
    return NextResponse.json({ error: "openai_not_configured" }, { status: 503 });
  }

  const userId = await requireAuthUserId();
  if (!userId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const contentType = request.headers.get("content-type") || "";
  let conversationId: string | null = null;
  let message = "";
  let lang: "bn" | "en" = "bn";
  let imageUrl: string | null = null;
  let imageFile: File | null = null;

  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      const rawConversationId = form.get("conversationId");
      conversationId =
        typeof rawConversationId === "string" && rawConversationId.length > 0
          ? rawConversationId
          : null;
      message = String(form.get("message") ?? "");
      const rawLang = String(form.get("lang") ?? "bn");
      lang = rawLang === "en" ? "en" : "bn";
      const file = form.get("image");
      if (file instanceof File && file.size > 0) {
        imageFile = file;
      }
    } else {
      const json = await request.json();
      const parsed = bodySchema.safeParse(json);
      if (!parsed.success) {
        return NextResponse.json({ error: "invalid_request" }, { status: 400 });
      }
      conversationId = parsed.data.conversationId ?? null;
      message = parsed.data.message ?? "";
      lang = parsed.data.lang;
      imageUrl = parsed.data.imageUrl ?? null;
    }
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const trimmed = message.trim();
  if (!trimmed && !imageFile && !imageUrl) {
    return NextResponse.json({ error: "empty_message" }, { status: 400 });
  }

  if (imageFile) {
    if (!isCloudinaryConfigured()) {
      return NextResponse.json(
        { error: "cloudinary_not_configured" },
        { status: 503 }
      );
    }
    try {
      imageUrl = await uploadImageToCloudinary(
        imageFile,
        "agrisense/assistant"
      );
    } catch {
      return NextResponse.json({ error: "upload_failed" }, { status: 500 });
    }
  }

  try {
    let conversation = conversationId
      ? await findConversationById(conversationId, userId)
      : null;

    if (conversationId && !conversation) {
      return NextResponse.json({ error: "conversation_not_found" }, { status: 404 });
    }

    if (!conversation) {
      conversation = await createConversation(userId);
    }

    const userContent =
      trimmed ||
      (lang === "bn"
        ? "এই ছবিটি বিশ্লেষণ করে পরামর্শ দিন।"
        : "Please analyze this image and advise.");

    const history = await getRecentMessagesForContext(conversation.id, 18);

    const userMessage = await appendMessage({
      conversationId: conversation.id,
      role: "user",
      content: userContent,
      imageUrl,
    });

    const isFirstMessage = history.length === 0;
    if (isFirstMessage) {
      await touchConversation(
        conversation.id,
        generateConversationTitle(userContent)
      );
    } else {
      await touchConversation(conversation.id);
    }

    const replyText = await generateAssistantReply({
      lang,
      history: history.map((m) => ({
        role: m.role,
        content: m.content,
        imageUrl: m.imageUrl,
      })),
      userText: userContent,
      imageUrl,
    });

    const assistantMessage = await appendMessage({
      conversationId: conversation.id,
      role: "assistant",
      content: replyText,
    });

    await touchConversation(conversation.id);

    const refreshed = await findConversationById(conversation.id, userId);

    return NextResponse.json({
      conversationId: conversation.id,
      title: refreshed?.title ?? "",
      userMessage: serializeMessage(userMessage),
      assistantMessage: serializeMessage(assistantMessage),
    });
  } catch (error) {
    console.error("[assistant/chat]", error);
    return NextResponse.json({ error: "assistant_failed" }, { status: 500 });
  }
}
