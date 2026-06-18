"use client";

import { cn } from "@/lib/utils";

interface AuthCardProps {
  children: React.ReactNode;
  className?: string;
}

export function AuthCard({ children, className }: AuthCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-krishi-mist/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm",
        "dark:border-krishi-dark-border dark:bg-krishi-dark-surface/80 sm:p-8",
        className
      )}
    >
      {children}
    </div>
  );
}
