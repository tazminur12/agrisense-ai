"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, PanelLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ChatSidebar } from "@/components/ai-assistant/ChatSidebar";
import { ChatMessageBubble } from "@/components/ai-assistant/ChatMessageBubble";
import { ChatInputBar } from "@/components/ai-assistant/ChatInputBar";
import { ChatEmptyState } from "@/components/ai-assistant/ChatEmptyState";
import { TypingIndicator } from "@/components/ai-assistant/TypingIndicator";
import {
  mockThreads,
  createThread,
  createMessage,
  generateThreadTitle,
  simulateAiResponse,
  type ChatThread,
  type MessageFeedback,
} from "@/components/ai-assistant/chat-data";
import { useLanguage } from "@/hooks/useLanguage";

export function AiAssistantChat() {
  const { t } = useLanguage();
  const [threads, setThreads] = useState<ChatThread[]>(mockThreads);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(
    mockThreads[0]?.id ?? null
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileHistoryOpen, setMobileHistoryOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeThread = threads.find((th) => th.id === activeThreadId) ?? null;
  const messages = activeThread?.messages ?? [];

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  const updateThread = useCallback(
    (threadId: string, updater: (thread: ChatThread) => ChatThread) => {
      setThreads((prev) =>
        prev.map((th) => (th.id === threadId ? updater(th) : th))
      );
    },
    []
  );

  const handleNewConversation = () => {
    const thread = createThread();
    setThreads((prev) => [thread, ...prev]);
    setActiveThreadId(thread.id);
    setInput("");
    setPendingImage(null);
    setMobileHistoryOpen(false);
  };

  const handleSelectThread = (id: string) => {
    setActiveThreadId(id);
    setMobileHistoryOpen(false);
  };

  const handleFeedback = (messageId: string, feedback: MessageFeedback) => {
    if (!activeThreadId) return;
    updateThread(activeThreadId, (thread) => ({
      ...thread,
      messages: thread.messages.map((m) =>
        m.id === messageId ? { ...m, feedback } : m
      ),
    }));
  };

  const sendMessage = async (text: string, imageUrl?: string) => {
    const content = text.trim();
    if (!content && !imageUrl) return;

    let threadId = activeThreadId;
    if (!threadId) {
      const thread = createThread();
      setThreads((prev) => [thread, ...prev]);
      threadId = thread.id;
      setActiveThreadId(threadId);
    }

    const userMessage = createMessage(
      "user",
      content || t("assistant.imageOnlyMessage"),
      imageUrl
    );

    updateThread(threadId, (thread) => {
      const isFirst = thread.messages.length === 0;
      return {
        ...thread,
        title: isFirst ? generateThreadTitle(content || t("assistant.imageChat")) : thread.title,
        messages: [...thread.messages, userMessage],
        updatedAt: new Date().toISOString(),
      };
    });

    setInput("");
    setPendingImage(null);
    setIsTyping(true);

    try {
      const reply = await simulateAiResponse(content, !!imageUrl);
      const assistantMessage = createMessage("assistant", reply);

      updateThread(threadId, (thread) => ({
        ...thread,
        messages: [...thread.messages, assistantMessage],
        updatedAt: new Date().toISOString(),
      }));
    } finally {
      setIsTyping(false);
    }
  };

  const handleSend = () => {
    sendMessage(input, pendingImage ?? undefined);
  };

  const handleAttachImage = (_file: File, previewUrl: string) => {
    setPendingImage(previewUrl);
  };

  const handleRemoveImage = () => {
    if (pendingImage?.startsWith("blob:")) {
      URL.revokeObjectURL(pendingImage);
    }
    setPendingImage(null);
  };

  const sidebarContent = (
    <ChatSidebar
      threads={threads}
      activeThreadId={activeThreadId}
      onSelectThread={handleSelectThread}
      onNewConversation={handleNewConversation}
      className="h-full w-full border-0"
    />
  );

  return (
    <div className="-mx-4 flex h-[calc(100dvh-7.5rem)] min-h-[520px] overflow-hidden rounded-xl border border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface md:-mx-6">
      {/* Desktop sidebar */}
      {sidebarOpen && (
        <div className="hidden md:flex">
          <ChatSidebar
            threads={threads}
            activeThreadId={activeThreadId}
            onSelectThread={handleSelectThread}
            onNewConversation={handleNewConversation}
            onToggleCollapse={() => setSidebarOpen(false)}
          />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Chat header */}
        <div className="flex items-center gap-2 border-b border-krishi-mist px-3 py-2 dark:border-krishi-dark-border">
          {!sidebarOpen && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="hidden md:flex"
              onClick={() => setSidebarOpen(true)}
              aria-label={t("assistant.showHistory")}
            >
              <PanelLeft className="h-5 w-5" />
            </Button>
          )}

          <Sheet open={mobileHistoryOpen} onOpenChange={setMobileHistoryOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label={t("assistant.chatHistory")}
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-72 p-0"
              closeLabel={t("common.closeMenu")}
            >
              {sidebarContent}
            </SheetContent>
          </Sheet>

          <h1 className="truncate text-sm font-semibold text-krishi-ink dark:text-krishi-dark-text md:text-base">
            {activeThread?.title || t("assistant.newConversation")}
          </h1>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-3 py-4 md:px-6">
          {messages.length === 0 && !isTyping ? (
            <ChatEmptyState onSelectSuggestion={sendMessage} />
          ) : (
            <div className="mx-auto flex max-w-3xl flex-col gap-4">
              {messages.map((message) => (
                <ChatMessageBubble
                  key={message.id}
                  message={message}
                  onFeedback={handleFeedback}
                />
              ))}
              {isTyping && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <ChatInputBar
          value={input}
          onChange={setInput}
          onSend={handleSend}
          onAttachImage={handleAttachImage}
          disabled={isTyping}
          imagePreview={pendingImage}
          onRemoveImage={handleRemoveImage}
        />
      </div>
    </div>
  );
}
