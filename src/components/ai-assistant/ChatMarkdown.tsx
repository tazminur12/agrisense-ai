"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

interface ChatMarkdownProps {
  content: string;
  className?: string;
  variant?: "assistant" | "user";
}

export function ChatMarkdown({
  content,
  className,
  variant = "assistant",
}: ChatMarkdownProps) {
  const isUser = variant === "user";

  return (
    <div
      className={cn(
        "chat-md text-[15px] leading-7",
        isUser ? "text-white dark:text-krishi-dark-bg" : "text-krishi-ink dark:text-krishi-dark-text",
        className
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1
              className={cn(
                "mb-2 mt-3 text-lg font-semibold tracking-tight first:mt-0",
                isUser ? "text-white" : "text-krishi-canopy dark:text-krishi-sprout"
              )}
            >
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2
              className={cn(
                "mb-2 mt-3 text-base font-semibold tracking-tight first:mt-0",
                isUser ? "text-white" : "text-krishi-canopy dark:text-krishi-sprout"
              )}
            >
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3
              className={cn(
                "mb-1.5 mt-3 text-[15px] font-semibold first:mt-0",
                isUser ? "text-white/95" : "text-krishi-ink dark:text-krishi-dark-text"
              )}
            >
              {children}
            </h3>
          ),
          h4: ({ children }) => (
            <h4 className="mb-1 mt-2 text-sm font-semibold first:mt-0">
              {children}
            </h4>
          ),
          p: ({ children }) => (
            <p className="mb-2.5 last:mb-0 whitespace-pre-wrap">{children}</p>
          ),
          strong: ({ children }) => (
            <strong
              className={cn(
                "font-semibold",
                isUser ? "text-white" : "text-krishi-ink dark:text-krishi-dark-text"
              )}
            >
              {children}
            </strong>
          ),
          em: ({ children }) => <em className="italic opacity-90">{children}</em>,
          ul: ({ children }) => (
            <ul className="mb-2.5 list-disc space-y-1 pl-5 last:mb-0">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-2.5 list-decimal space-y-1.5 pl-5 last:mb-0">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="leading-7 [&>p]:mb-0">{children}</li>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "underline underline-offset-2",
                isUser
                  ? "text-white"
                  : "text-krishi-leaf hover:text-krishi-canopy dark:text-krishi-sprout"
              )}
            >
              {children}
            </a>
          ),
          blockquote: ({ children }) => (
            <blockquote
              className={cn(
                "my-2 border-l-2 pl-3 text-sm italic",
                isUser
                  ? "border-white/40 text-white/90"
                  : "border-krishi-leaf/50 text-krishi-ink/80 dark:text-krishi-dark-text/80"
              )}
            >
              {children}
            </blockquote>
          ),
          code: ({ className: codeClassName, children, ...props }) => {
            const isBlock = Boolean(codeClassName?.includes("language-"));
            if (isBlock) {
              return (
                <code
                  className={cn(
                    "block overflow-x-auto rounded-xl p-3 font-mono text-[13px] leading-6",
                    isUser
                      ? "bg-black/20 text-white"
                      : "bg-krishi-mist/70 text-krishi-ink dark:bg-krishi-dark-border/60 dark:text-krishi-dark-text"
                  )}
                  {...props}
                >
                  {children}
                </code>
              );
            }
            return (
              <code
                className={cn(
                  "rounded-md px-1.5 py-0.5 font-mono text-[13px]",
                  isUser
                    ? "bg-black/20 text-white"
                    : "bg-krishi-mist/80 text-krishi-canopy dark:bg-krishi-dark-border dark:text-krishi-sprout"
                )}
                {...props}
              >
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="mb-2.5 overflow-x-auto last:mb-0">{children}</pre>
          ),
          hr: () => (
            <hr
              className={cn(
                "my-3 border-0 border-t",
                isUser
                  ? "border-white/25"
                  : "border-krishi-mist dark:border-krishi-dark-border"
              )}
            />
          ),
          table: ({ children }) => (
            <div className="mb-2.5 overflow-x-auto last:mb-0">
              <table className="w-full min-w-[240px] border-collapse text-left text-sm">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th
              className={cn(
                "border px-2 py-1.5 font-semibold",
                isUser
                  ? "border-white/30"
                  : "border-krishi-mist dark:border-krishi-dark-border"
              )}
            >
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td
              className={cn(
                "border px-2 py-1.5",
                isUser
                  ? "border-white/30"
                  : "border-krishi-mist dark:border-krishi-dark-border"
              )}
            >
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
