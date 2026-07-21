"use client";

import Image from "next/image";
import { Leaf, Copy, ThumbsUp, ThumbsDown, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { ChatMarkdown } from "@/components/ai-assistant/ChatMarkdown";
import type { ChatMessage, MessageFeedback } from "@/components/ai-assistant/chat-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface ChatMessageBubbleProps {
  message: ChatMessage;
  onFeedback: (id: string, feedback: MessageFeedback) => void;
}

export function ChatMessageBubble({
  message,
  onFeedback,
}: ChatMessageBubbleProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      toast.success(t("assistant.copied"));
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(t("assistant.copyFailed"));
    }
  };

  return (
    <div
      className={cn(
        "group flex gap-2",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {!isUser && (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-krishi-canopy/10 dark:bg-krishi-leaf/15">
          <Leaf className="h-4 w-4 text-krishi-leaf" aria-hidden />
        </div>
      )}

      <div
        className={cn(
          "max-w-[85%] sm:max-w-[75%]",
          isUser ? "items-end" : "items-start"
        )}
      >
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm leading-relaxed",
            isUser
              ? "rounded-br-md bg-krishi-canopy text-white dark:bg-krishi-leaf dark:text-krishi-dark-bg"
              : "rounded-bl-md border border-krishi-mist bg-white text-krishi-ink dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text"
          )}
        >
          {message.imageUrl && (
            <div className="relative mb-2 h-40 w-full min-w-[200px] overflow-hidden rounded-lg">
              <Image
                src={message.imageUrl}
                alt=""
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          )}
          {isUser ? (
            <p className="whitespace-pre-wrap text-[15px] leading-7">
              {message.content}
            </p>
          ) : (
            <ChatMarkdown content={message.content} variant="assistant" />
          )}
        </div>

        {!isUser && (
          <div className="mt-1 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 max-sm:opacity-100">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={handleCopy}
              aria-label={t("assistant.copy")}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-krishi-leaf" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className={cn(
                "h-8 w-8",
                message.feedback === "up" && "text-krishi-leaf"
              )}
              onClick={() =>
                onFeedback(message.id, message.feedback === "up" ? null : "up")
              }
              aria-label={t("assistant.thumbsUp")}
            >
              <ThumbsUp className="h-3.5 w-3.5" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className={cn(
                "h-8 w-8",
                message.feedback === "down" && "text-krishi-danger"
              )}
              onClick={() =>
                onFeedback(
                  message.id,
                  message.feedback === "down" ? null : "down"
                )
              }
              aria-label={t("assistant.thumbsDown")}
            >
              <ThumbsDown className="h-3.5 w-3.5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
