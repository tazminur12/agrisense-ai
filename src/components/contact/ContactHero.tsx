"use client";

import { SmartImage } from "@/components/shared/SmartImage";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { contactInfo } from "@/components/contact/contact-data";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function ContactHero() {
  const { lang, t } = useLanguage();

  return (
    <section className="relative isolate min-h-[min(58svh,480px)] overflow-hidden">
      <SmartImage kind="hero" widthHint={1920} qualityHint={85}
        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1920&q=85"
        alt={t("contactPage.heroTitle")}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,26,20,0.6)_0%,rgba(14,26,20,0.42)_45%,rgba(14,26,20,0.82)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgba(244,185,66,0.22)_0%,transparent_45%),radial-gradient(ellipse_at_90%_85%,rgba(63,140,95,0.18)_0%,transparent_40%)]"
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
            {t("contactPage.heroTitle")}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {t("contactPage.heroSubtitle")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              asChild
              className="h-12 min-h-12 w-full gap-2 bg-krishi-sun px-8 text-krishi-ink shadow-[0_12px_40px_-12px_rgba(244,185,66,0.65)] hover:bg-[#f7c65a] sm:w-auto"
            >
              <a href={contactInfo.phoneHref}>
                <Phone className="h-4 w-4" />
                {t("contactPage.heroCall")}
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="h-12 min-h-12 w-full gap-2 border-white/30 bg-white/10 px-8 text-white backdrop-blur-sm hover:bg-white/18 hover:text-white sm:w-auto"
            >
              <a href={contactInfo.emailHref}>
                <Mail className="h-4 w-4" />
                {t("contactPage.heroEmail")}
              </a>
            </Button>
          </div>

          <Link
            href="#contact-form"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-krishi-sun"
          >
            {t("contactPage.heroFormLink")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-krishi-rice to-transparent dark:from-krishi-dark-bg"
      />
    </section>
  );
}
