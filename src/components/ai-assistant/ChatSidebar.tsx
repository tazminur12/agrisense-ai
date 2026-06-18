"use client";

import { PanelLeft, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import type { ChatThread } from "@/components/ai-assistant/chat-data";
import { cn } from "@/lib/utils";

interface ChatSidebarProps {
  threads: ChatThread[];
  activeThreadId: string | null;
  onSelectThread: (id: string) => void;
  onNewConversation: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  className?: string;
}

export function ChatSidebar({
  threads,
  activeThreadId,
  onSelectThread,
  onNewConversation,
  collapsed,
  onToggleCollapse,
  className,
}: ChatSidebarProps) {
  const { t } = useLanguage();

  if (collapsed) return null;

  return (
    <aside
      className={cn(
        "flex w-64 shrink-0 flex-col border-r border-krishi-mist bg-white dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-krishi-mist p-3 dark:border-krishi-dark-border">
        {onToggleCollapse && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="hidden shrink-0 lg:flex"
            onClick={onToggleCollapse}
            aria-label={t("assistant.hideHistory")}
          >
            <PanelLeft className="h-5 w-5" />
          </Button>
        )}
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="min-h-[44px] flex-1 justify-start gap-2"
          onClick={onNewConversation}
        >
          <Plus className="h-4 w-4" />
          {t("assistant.newConversation")}
        </Button>
      </div>

      <nav className="flex-1 overflow-y-auto p-2" aria-label={t("assistant.chatHistory")}>
        {threads.length === 0 ? (
          <p className="px-2 py-4 text-center text-xs text-krishi-ink/50 dark:text-krishi-dark-text/50">
            {t("assistant.noHistory")}
          </p>
        ) : (
          <ul className="space-y-1">
            {threads.map((thread) => (
              <li key={thread.id}>
                <button
                  type="button"
                  onClick={() => onSelectThread(thread.id)}
                  className={cn(
                    "w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                    "min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf",
                    activeThreadId === thread.id
                      ? "bg-krishi-canopy/10 font-medium text-krishi-canopy dark:bg-krishi-leaf/15 dark:text-krishi-sprout"
                      : "text-krishi-ink/70 hover:bg-krishi-mist/60 dark:text-krishi-dark-text/70 dark:hover:bg-krishi-dark-border"
                  )}
                >
                  <span className="line-clamp-2">
                    {thread.title || t("assistant.untitledChat")}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </aside>
  );
}
