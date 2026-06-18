"use client";

import Link from "next/link";

interface AuthFooterLinkProps {
  prompt: string;
  linkLabel: string;
  href: string;
}

export function AuthFooterLink({ prompt, linkLabel, href }: AuthFooterLinkProps) {
  return (
    <p className="mt-6 text-center text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
      {prompt}{" "}
      <Link
        href={href}
        className="font-semibold text-krishi-leaf underline-offset-4 transition-colors hover:text-krishi-canopy hover:underline dark:hover:text-krishi-sprout"
      >
        {linkLabel}
      </Link>
    </p>
  );
}
