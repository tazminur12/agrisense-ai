"use client";

import Image from "next/image";
import type { PartnerItem } from "@/components/partners/partners-data";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

interface PartnerLogoCardProps {
  partner: PartnerItem;
  variant?: "slider" | "grid";
  className?: string;
}

export function PartnerLogoCard({
  partner,
  variant = "slider",
  className,
}: PartnerLogoCardProps) {
  const { t } = useLanguage();
  const name = t(partner.nameKey);

  return (
    <article
      className={cn(
        "group flex shrink-0 flex-col overflow-hidden rounded-2xl border border-krishi-mist/80 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-krishi-leaf/30 hover:shadow-md dark:border-krishi-dark-border dark:bg-krishi-dark-surface",
        variant === "slider" && "w-[220px] sm:w-[240px]",
        variant === "grid" && "h-full",
        className
      )}
      title={name}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-krishi-rice/50 dark:bg-krishi-dark-bg/50",
          variant === "slider" ? "aspect-[5/2]" : "aspect-[5/2] sm:aspect-[2/1]"
        )}
      >
        <Image
          src={partner.image}
          alt={name}
          fill
          className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          sizes={variant === "slider" ? "240px" : "(max-width: 640px) 100vw, 25vw"}
        />
      </div>
      {variant === "grid" && (
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-semibold text-krishi-ink dark:text-krishi-dark-text">
            {name}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t(partner.descKey)}
          </p>
        </div>
      )}
    </article>
  );
}
