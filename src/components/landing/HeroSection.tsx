"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SmartImage } from "@/components/shared/SmartImage";
import { useLanguage } from "@/hooks/useLanguage";
import { MEDIA } from "@/lib/images/cdn";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const { lang, t } = useLanguage();

  return (
    <section className="relative isolate min-h-[min(92svh,900px)] overflow-hidden">
      <SmartImage
        src={MEDIA.heroField()}
        kind="hero"
        widthHint={1920}
        alt={t("landing.heroImageAlt")}
        fill
        priority
        fallbackSrcs={[
          "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1920&q=85",
        ]}
        className="object-cover object-[center_35%]"
        sizes="100vw"
      />

      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(105deg,rgba(14,26,20,0.78)_0%,rgba(14,26,20,0.45)_48%,rgba(27,77,62,0.35)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_12%,rgba(244,185,66,0.32)_0%,transparent_38%),radial-gradient(ellipse_at_10%_90%,rgba(63,140,95,0.25)_0%,transparent_42%)]"
      />

      <div className="relative z-10 mx-auto flex min-h-[min(92svh,900px)] w-full max-w-7xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:justify-center lg:pb-28 lg:pt-24">
        <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-3 duration-700 fill-mode-both motion-reduce:animate-none">
          <p
            className={cn(
              "text-[1.35rem] font-bold tracking-tight text-krishi-sun sm:text-2xl",
              lang === "bn" ? "font-display-bn" : "font-display-en"
            )}
          >
            AgriSense AI
          </p>

          <h1
            className={cn(
              "mt-3 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]",
              lang === "bn" ? "font-display-bn" : "font-display-en"
            )}
          >
            {t("landing.heroTitle")}
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/82 sm:text-lg">
            {t("landing.heroSubtitle")}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              asChild
              className="h-12 min-h-12 w-full gap-2 bg-krishi-sun px-8 text-krishi-ink shadow-[0_12px_40px_-12px_rgba(244,185,66,0.65)] hover:bg-[#f7c65a] sm:w-auto"
            >
              <Link href="/register">
                {t("landing.startFree")}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="h-12 min-h-12 w-full gap-2 border-white/35 bg-white/10 px-8 text-white backdrop-blur-sm hover:bg-white/18 hover:text-white sm:w-auto"
            >
              <Link href="/demo">
                <Play className="h-4 w-4 fill-current" aria-hidden />
                {t("landing.watchDemo")}
              </Link>
            </Button>
          </div>

          <p className="mt-7 text-sm text-white/70">{t("landing.trustBadge")}</p>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-krishi-rice via-krishi-rice/80 to-transparent dark:from-krishi-dark-bg dark:via-krishi-dark-bg/80"
      />
    </section>
  );
}
