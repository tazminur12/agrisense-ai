"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ChatMarkdown } from "@/components/ai-assistant/ChatMarkdown";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";
import { cn } from "@/lib/utils";

type ChatRole = "user" | "assistant";

interface PublicChatMessage {
  id: string;
  role: ChatRole;
  content: string;
}

const SUGGESTION_KEYS: TranslationKey[] = [
  "publicChat.suggest1",
  "publicChat.suggest2",
  "publicChat.suggest3",
];

export function PublicChatbot() {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<PublicChatMessage[]>([]);
  const endRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending, open]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || sending) return;

    const userMessage: PublicChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content,
    };

    const history = messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setSending(true);

    try {
      const response = await fetch("/api/public/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          lang: lang === "en" ? "en" : "bn",
          history,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        const errorKey =
          data.error === "rate_limited"
            ? "publicChat.errorRateLimit"
            : data.error === "openai_not_configured"
              ? "publicChat.errorConfig"
              : "publicChat.errorFailed";
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: t(errorKey),
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply!,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: t("publicChat.errorFailed"),
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-end p-4 sm:p-6">
      <div className="pointer-events-auto flex flex-col items-end gap-3">
        {open && (
          <div
            ref={panelRef}
            role="dialog"
            aria-label={t("publicChat.title")}
            className={cn(
              "flex w-[min(100vw-2rem,380px)] flex-col overflow-hidden rounded-2xl border border-krishi-mist bg-white shadow-2xl",
              "dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
              "h-[min(70vh,560px)]"
            )}
          >
            <header className="relative overflow-hidden bg-gradient-to-br from-krishi-canopy via-[#1f5c4a] to-[#2f2418] px-4 py-3 text-white">
              <div
                className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-krishi-sun/25 blur-2xl"
                aria-hidden
              />
              <div className="relative flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                    <Bot className="h-5 w-5" aria-hidden />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t("publicChat.title")}</p>
                    <p className="text-xs text-white/75">{t("publicChat.subtitle")}</p>
                  </div>
                </div>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="h-9 w-9 text-white hover:bg-white/15 hover:text-white"
                  onClick={() => setOpen(false)}
                  aria-label={t("publicChat.close")}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto bg-krishi-rice/50 px-3 py-3 dark:bg-krishi-dark-bg/40">
              {messages.length === 0 ? (
                <div className="space-y-3 rounded-xl border border-krishi-mist/80 bg-white p-3 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
                  <p className="text-sm leading-relaxed text-krishi-ink/80 dark:text-krishi-dark-text/80">
                    {t("publicChat.greeting")}
                  </p>
                  <div className="flex flex-col gap-2">
                    {SUGGESTION_KEYS.map((key) => (
                      <button
                        key={key}
                        type="button"
                        disabled={sending}
                        onClick={() => void send(t(key))}
                        className={cn(
                          "min-h-[44px] rounded-xl border border-krishi-mist px-3 py-2 text-left text-sm",
                          "text-krishi-ink transition-colors hover:border-krishi-leaf/40 hover:bg-krishi-leaf/5",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf",
                          "dark:border-krishi-dark-border dark:text-krishi-dark-text dark:hover:bg-krishi-leaf/10"
                        )}
                      >
                        {t(key)}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((message) => {
                  const isUser = message.role === "user";
                  return (
                    <div
                      key={message.id}
                      className={cn(
                        "flex",
                        isUser ? "justify-end" : "justify-start"
                      )}
                    >
                      <div
                        className={cn(
                          "max-w-[90%] rounded-2xl px-3 py-2.5 text-sm",
                          isUser
                            ? "rounded-br-md bg-krishi-canopy text-white dark:bg-krishi-leaf dark:text-krishi-dark-bg"
                            : "rounded-bl-md border border-krishi-mist bg-white text-krishi-ink dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text"
                        )}
                      >
                        {isUser ? (
                          <p className="whitespace-pre-wrap leading-6">
                            {message.content}
                          </p>
                        ) : (
                          <ChatMarkdown
                            content={message.content}
                            variant="assistant"
                            className="text-sm leading-6"
                          />
                        )}
                      </div>
                    </div>
                  );
                })
              )}

              {sending && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md border border-krishi-mist bg-white px-3 py-2 text-sm text-krishi-ink/60 dark:border-krishi-dark-border dark:bg-krishi-dark-surface dark:text-krishi-dark-text/60">
                    {t("publicChat.typing")}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="border-t border-krishi-mist bg-white p-3 dark:border-krishi-dark-border dark:bg-krishi-dark-surface">
              <div className="flex items-end gap-2">
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void send(input);
                    }
                  }}
                  placeholder={t("publicChat.placeholder")}
                  disabled={sending}
                  rows={1}
                  className="min-h-[44px] max-h-28 flex-1 resize-none"
                  aria-label={t("publicChat.placeholder")}
                />
                <Button
                  type="button"
                  size="icon"
                  className="h-11 w-11 shrink-0"
                  disabled={sending || !input.trim()}
                  onClick={() => void send(input)}
                  aria-label={t("publicChat.send")}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="mt-2 text-center text-[11px] text-krishi-ink/45 dark:text-krishi-dark-text/45">
                {t("publicChat.footerHint")}{" "}
                <Link
                  href="/register"
                  className="font-medium text-krishi-leaf underline-offset-2 hover:underline"
                >
                  {t("publicChat.registerLink")}
                </Link>
              </p>
            </div>
          </div>
        )}

        <Button
          type="button"
          size="lg"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "h-14 min-w-[56px] gap-2 rounded-full px-5 shadow-lg",
            "bg-krishi-canopy text-white hover:bg-krishi-leaf",
            "dark:bg-krishi-leaf dark:text-krishi-dark-bg dark:hover:bg-krishi-sprout"
          )}
          aria-expanded={open}
          aria-label={open ? t("publicChat.close") : t("publicChat.open")}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden />
          ) : (
            <>
              <MessageCircle className="h-5 w-5" aria-hidden />
              <span className="hidden sm:inline">{t("publicChat.openLabel")}</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
