"use client";

import { SmartImage } from "@/components/shared/SmartImage";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function BlogHero() {
  const { lang, t } = useLanguage();

  return (
    <section className="relative isolate min-h-[min(58svh,480px)] overflow-hidden">
      <SmartImage kind="hero" widthHint={1920} qualityHint={85}
        src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920&q=85"
        alt={t("blogPage.heroTitle")}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,26,20,0.58)_0%,rgba(14,26,20,0.4)_45%,rgba(14,26,20,0.8)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgba(244,185,66,0.2)_0%,transparent_45%),radial-gradient(ellipse_at_90%_85%,rgba(63,140,95,0.16)_0%,transparent_40%)]"
      />

      <div className="relative z-10 mx-auto flex min-h-[min(58svh,480px)] w-full max-w-7xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6 sm:pb-16 lg:justify-center lg:pb-16">
        <div className="max-w-2xl">
          <p
            className={cn(
              "text-sm font-semibold uppercase tracking-[0.18em] text-krishi-sun",
              lang === "bn" ? "tracking-[0.08em]" : "font-display-en"
            )}
          >
            AgriSense AI
          </p>
          <h1
            className={cn(
              "mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl",
              lang === "bn" ? "font-display-bn" : "font-display-en"
            )}
          >
            {t("blogPage.heroTitle")}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {t("blogPage.heroSubtitle")}
          </p>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/65">
            <span>{t("blogPage.statPosts")}</span>
            <span className="text-white/30">·</span>
            <span>{t("blogPage.statCategories")}</span>
            <span className="text-white/30">·</span>
            <span>{t("blogPage.statLanguage")}</span>
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-krishi-rice to-transparent dark:from-krishi-dark-bg"
      />
    </section>
  );
}
