"use client";

interface AuthSectionProps {
  title: string;
  children: React.ReactNode;
}

export function AuthSection({ title, children }: AuthSectionProps) {
  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-krishi-leaf dark:text-krishi-sprout">
        {title}
      </p>
      <div className="space-y-4">{children}</div>
    </div>
  );
}
