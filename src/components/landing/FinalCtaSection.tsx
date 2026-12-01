"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { ScrollReveal } from "@/components/landing/ScrollReveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export function FinalCtaSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="contact" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
      <ScrollReveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] px-6 py-16 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden
            className="absolute inset-0 bg-krishi-canopy"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,rgba(244,185,66,0.35)_0%,transparent_48%),radial-gradient(ellipse_at_92%_100%,rgba(143,209,158,0.22)_0%,transparent_46%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg width='72' height='72' viewBox='0 0 72 72' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M36 8c2.5 10 10 17.5 20 20-10 2.5-17.5 10-20 20-2.5-10-10-17.5-20-20 10-2.5 17.5-10 20-20z' fill='%23ffffff'/%3E%3C/svg%3E\")",
            }}
          />

          <div className="relative mx-auto max-w-2xl">
            <p
              className={cn(
                "text-lg font-bold text-krishi-sun sm:text-xl",
                lang === "bn" ? "font-display-bn" : "font-display-en"
              )}
            >
              AgriSense AI
            </p>
            <h2
              className={cn(
                "mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]",
                lang === "bn" ? "font-display-bn" : "font-display-en"
              )}
            >
              {t("landing.finalCtaTitle")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {t("landing.finalCtaSubtitle")}
            </p>

            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Button
                size="lg"
                className="h-12 min-h-12 gap-2 bg-krishi-sun px-8 text-krishi-ink hover:bg-[#f7c65a]"
                asChild
              >
                <Link href="/register">
                  {t("landing.finalCtaButton")}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 min-h-12 gap-2 border-white/35 bg-white/10 px-7 text-white hover:bg-white/18 hover:text-white"
                asChild
              >
                <Link href="/demo">
                  <Play className="h-4 w-4 fill-current" aria-hidden />
                  {t("landing.watchDemo")}
                </Link>
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="h-12 min-h-12 px-5 text-white/85 hover:bg-white/10 hover:text-white"
                asChild
              >
                <Link href="/pricing">{t("landing.finalCtaSecondary")}</Link>
              </Button>
            </div>

            <p className="mt-6 text-sm text-white/65">{t("landing.noCreditCard")}</p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
