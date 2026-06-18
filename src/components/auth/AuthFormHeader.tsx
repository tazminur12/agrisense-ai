"use client";

interface AuthFormHeaderProps {
  title: string;
  subtitle?: string;
}

export function AuthFormHeader({ title, subtitle }: AuthFormHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-3xl">
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-2 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65 sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
