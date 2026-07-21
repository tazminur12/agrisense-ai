import { NextResponse } from "next/server";
import { z } from "zod";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";
import { getOpenAIClient, isOpenAIConfigured } from "@/lib/assistant/openai";
import { OPENAI_CHAT_MODEL } from "@/lib/assistant/prompt";
import { buildPublicProductSystemPrompt } from "@/lib/assistant/public-prompt";

const historyItemSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(4000),
});

const bodySchema = z.object({
  message: z.string().trim().min(1).max(2000),
  lang: z.enum(["bn", "en"]).optional().default("bn"),
  history: z.array(historyItemSchema).max(16).optional().default([]),
});

/** Simple in-memory rate limit (best-effort on single instance). */
const buckets = new Map<string, { count: number; resetAt: number }>();
const LIMIT = 20;
const WINDOW_MS = 60 * 60 * 1000;

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function allowRequest(key: string): boolean {
  const now = Date.now();
  const current = buckets.get(key);
  if (!current || now > current.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (current.count >= LIMIT) return false;
  current.count += 1;
  return true;
}

export async function POST(request: Request) {
  if (!isOpenAIConfigured()) {
    return NextResponse.json({ error: "openai_not_configured" }, { status: 503 });
  }

  const key = clientKey(request);
  if (!allowRequest(key)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const { message, lang, history } = parsed.data;

  try {
    const client = getOpenAIClient();
    const messages: ChatCompletionMessageParam[] = [
      { role: "system", content: buildPublicProductSystemPrompt(lang) },
      ...history.map((item) => ({
        role: item.role,
        content: item.content,
      })),
      { role: "user", content: message },
    ];

    const completion = await client.chat.completions.create({
      model: OPENAI_CHAT_MODEL,
      temperature: 0.4,
      max_tokens: 900,
      messages,
    });

    const reply = completion.choices[0]?.message?.content?.trim();
    if (!reply) {
      return NextResponse.json({ error: "empty_reply" }, { status: 500 });
    }

    return NextResponse.json({
      reply,
      model: OPENAI_CHAT_MODEL,
    });
  } catch (error) {
    console.error("[public/chat]", error);
    return NextResponse.json({ error: "assistant_failed" }, { status: 500 });
  }
}
