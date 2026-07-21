"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, PanelLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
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
import {
  createConversationOnApi,
  fetchConversationFromApi,
  fetchConversationsFromApi,
  sendAssistantMessageOnApi,
  setMessageFeedbackOnApi,
} from "@/lib/assistant/client";
import { isSupabaseConfigured } from "@/lib/platform-demo";
import { useLanguage } from "@/hooks/useLanguage";
import { toast } from "sonner";

export function AiAssistantChat() {
  const { lang, t } = useLanguage();
  const usingApi = isSupabaseConfigured();

  const [threads, setThreads] = useState<ChatThread[]>(usingApi ? [] : mockThreads);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(
    usingApi ? null : mockThreads[0]?.id ?? null
  );
  const [loading, setLoading] = useState(usingApi);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileHistoryOpen, setMobileHistoryOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [pendingImageFile, setPendingImageFile] = useState<File | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const loadedThreadIds = useRef(new Set<string>());

  const activeThread = threads.find((th) => th.id === activeThreadId) ?? null;
  const messages = activeThread?.messages ?? [];

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!usingApi) return;
      setLoading(true);
      try {
        const list = await fetchConversationsFromApi();
        if (cancelled) return;
        setThreads(list);
        if (list[0]) {
          setActiveThreadId(list[0].id);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [usingApi]);

  useEffect(() => {
    let cancelled = false;

    async function loadThread() {
      if (!usingApi || !activeThreadId) return;
      if (loadedThreadIds.current.has(activeThreadId)) return;

      const full = await fetchConversationFromApi(activeThreadId);
      if (cancelled || !full) return;

      loadedThreadIds.current.add(activeThreadId);
      setThreads((prev) =>
        prev.map((th) => (th.id === activeThreadId ? full : th))
      );
    }

    void loadThread();
    return () => {
      cancelled = true;
    };
  }, [activeThreadId, usingApi]);

  const updateThread = useCallback(
    (threadId: string, updater: (thread: ChatThread) => ChatThread) => {
      setThreads((prev) =>
        prev.map((th) => (th.id === threadId ? updater(th) : th))
      );
    },
    []
  );

  const handleNewConversation = async () => {
    if (usingApi) {
      const thread = await createConversationOnApi();
      if (!thread) {
        toast.error(t("assistant.errorGeneric"));
        return;
      }
      loadedThreadIds.current.add(thread.id);
      setThreads((prev) => [thread, ...prev]);
      setActiveThreadId(thread.id);
    } else {
      const thread = createThread();
      setThreads((prev) => [thread, ...prev]);
      setActiveThreadId(thread.id);
    }

    setInput("");
    clearPendingImage();
    setMobileHistoryOpen(false);
  };

  const handleSelectThread = (id: string) => {
    setActiveThreadId(id);
    setMobileHistoryOpen(false);
  };

  const clearPendingImage = () => {
    if (pendingImage?.startsWith("blob:")) {
      URL.revokeObjectURL(pendingImage);
    }
    setPendingImage(null);
    setPendingImageFile(null);
  };

  const handleFeedback = async (messageId: string, feedback: MessageFeedback) => {
    if (!activeThreadId) return;

    updateThread(activeThreadId, (thread) => ({
      ...thread,
      messages: thread.messages.map((m) =>
        m.id === messageId ? { ...m, feedback } : m
      ),
    }));

    if (usingApi) {
      const ok = await setMessageFeedbackOnApi(messageId, feedback);
      if (!ok) toast.error(t("assistant.errorGeneric"));
    }
  };

  const sendMessage = async (text: string, imageFile?: File | null) => {
    const content = text.trim();
    if (!content && !imageFile && !pendingImage) return;

    setIsTyping(true);
    setInput("");
    const fileToSend = imageFile ?? pendingImageFile;
    const preview = pendingImage;
    clearPendingImage();

    try {
      if (usingApi) {
        let threadId = activeThreadId;

        const optimisticUser = createMessage(
          "user",
          content || t("assistant.imageOnlyMessage"),
          preview ?? undefined
        );

        if (!threadId) {
          const created = await createConversationOnApi();
          if (!created) {
            toast.error(t("assistant.errorGeneric"));
            return;
          }
          threadId = created.id;
          loadedThreadIds.current.add(threadId);
          setThreads((prev) => [
            {
              ...created,
              title: generateThreadTitle(
                content || t("assistant.imageChat")
              ),
              messages: [optimisticUser],
            },
            ...prev,
          ]);
          setActiveThreadId(threadId);
        } else {
          updateThread(threadId, (thread) => {
            const isFirst = thread.messages.length === 0;
            return {
              ...thread,
              title: isFirst
                ? generateThreadTitle(content || t("assistant.imageChat"))
                : thread.title,
              messages: [...thread.messages, optimisticUser],
              updatedAt: new Date().toISOString(),
            };
          });
        }

        const result = await sendAssistantMessageOnApi({
          conversationId: threadId,
          message: content,
          lang: lang === "en" ? "en" : "bn",
          imageFile: fileToSend,
        });

        if (!result) {
          toast.error(t("assistant.errorFailed"));
          return;
        }

        loadedThreadIds.current.add(result.conversationId);
        setThreads((prev) => {
          const withoutTemp = prev.filter((th) => th.id !== threadId);
          const existing = prev.find((th) => th.id === result.conversationId);
          const baseMessages = (existing?.messages ?? []).filter(
            (m) => m.id !== optimisticUser.id
          );

          const nextThread: ChatThread = {
            id: result.conversationId,
            title: result.title || existing?.title || generateThreadTitle(content),
            updatedAt: new Date().toISOString(),
            messages: [
              ...baseMessages,
              result.userMessage,
              result.assistantMessage,
            ],
          };

          return [
            nextThread,
            ...withoutTemp.filter((th) => th.id !== result.conversationId),
          ];
        });
        setActiveThreadId(result.conversationId);
        return;
      }

      // Demo / offline mock path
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
        preview ?? undefined
      );

      updateThread(threadId, (thread) => {
        const isFirst = thread.messages.length === 0;
        return {
          ...thread,
          title: isFirst
            ? generateThreadTitle(content || t("assistant.imageChat"))
            : thread.title,
          messages: [...thread.messages, userMessage],
          updatedAt: new Date().toISOString(),
        };
      });

      const reply = await simulateAiResponse(content, !!fileToSend || !!preview);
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
    void sendMessage(input, pendingImageFile);
  };

  const handleAttachImage = (file: File, previewUrl: string) => {
    if (pendingImage?.startsWith("blob:")) {
      URL.revokeObjectURL(pendingImage);
    }
    setPendingImageFile(file);
    setPendingImage(previewUrl);
  };

  const handleRemoveImage = () => {
    clearPendingImage();
  };

  const sidebarContent = (
    <ChatSidebar
      threads={threads}
      activeThreadId={activeThreadId}
      onSelectThread={handleSelectThread}
      onNewConversation={() => void handleNewConversation()}
      className="h-full w-full border-0"
    />
  );

  if (loading) {
    return (
      <div className="-mx-4 flex h-[calc(100dvh-7.5rem)] min-h-[520px] overflow-hidden rounded-xl border border-krishi-mist bg-white p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-surface md:-mx-6">
        <Skeleton className="hidden w-64 rounded-xl md:block" />
        <div className="flex flex-1 flex-col gap-3 p-2">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-3/4" />
        </div>
      </div>
    );
  }

  return (
    <div className="-mx-4 flex h-[calc(100dvh-7.5rem)] min-h-[520px] overflow-hidden rounded-xl border border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface md:-mx-6">
      {sidebarOpen && (
        <div className="hidden md:flex">
          <ChatSidebar
            threads={threads}
            activeThreadId={activeThreadId}
            onSelectThread={handleSelectThread}
            onNewConversation={() => void handleNewConversation()}
            onToggleCollapse={() => setSidebarOpen(false)}
          />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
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

        <div className="flex-1 overflow-y-auto px-3 py-4 md:px-6">
          {messages.length === 0 && !isTyping ? (
            <ChatEmptyState
              onSelectSuggestion={(text) => void sendMessage(text)}
            />
          ) : (
            <div className="mx-auto flex max-w-3xl flex-col gap-4">
              {messages.map((message) => (
                <ChatMessageBubble
                  key={message.id}
                  message={message}
                  onFeedback={(id, feedback) => void handleFeedback(id, feedback)}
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
