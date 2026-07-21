"use client";

import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { formatDisplayDate } from "@/lib/format-date";
import type { TranslationKey } from "@/lib/translations";
import { useLanguage } from "@/hooks/useLanguage";
import { cn } from "@/lib/utils";

export type LegalSection = {
  id: string;
  titleKey: TranslationKey;
  paragraphs: string[];
};

interface LegalPageLayoutProps {
  titleKey: TranslationKey;
  lastUpdated: Date;
  sections: LegalSection[];
  variant?: "page" | "embedded";
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  }
}

export function LegalPageLayout({
  titleKey,
  lastUpdated,
  sections,
  variant = "page",
}: LegalPageLayoutProps) {
  const { t, lang } = useLanguage();
  const Wrapper = variant === "embedded" ? "section" : "main";

  return (
    <Wrapper
      className={
        variant === "embedded"
          ? "legal-page px-4 py-10 sm:px-6 sm:py-14"
          : "legal-page flex flex-1 flex-col px-4 py-10 sm:px-6 sm:py-14 print:py-6"
      }
    >
      <div className="mx-auto w-full max-w-6xl">
        <header className="mb-10 max-w-3xl border-b border-krishi-mist pb-8 dark:border-krishi-dark-border print:border-black/20">
          <h1 className="text-3xl font-bold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-4xl print:text-black">
            {t(titleKey)}
          </h1>
          <p className="mt-3 text-sm text-krishi-ink/55 dark:text-krishi-dark-text/55 print:text-black/70">
            {t("legalCommon.lastUpdated")}{" "}
            <time dateTime={lastUpdated.toISOString().slice(0, 10)}>
              {formatDisplayDate(lastUpdated, lang)}
            </time>
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-[minmax(200px,240px)_minmax(0,1fr)] lg:gap-14">
          <aside className="legal-toc print:hidden">
            <nav
              className="hidden lg:block lg:sticky lg:top-24"
              aria-label={t("legalCommon.tocLabel")}
            >
              <h2 className="text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
                {t("legalCommon.tocTitle")}
              </h2>
              <ol className="mt-4 space-y-1 border-l border-krishi-mist pl-4 dark:border-krishi-dark-border">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(section.id);
                      }}
                      className="block py-1.5 text-sm leading-snug text-krishi-ink/70 transition-colors hover:text-krishi-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:text-krishi-dark-text/70 dark:hover:text-krishi-sprout dark:focus-visible:ring-offset-krishi-dark-bg"
                    >
                      <span className="font-mono text-xs text-krishi-ink/40 dark:text-krishi-dark-text/40">
                        {index + 1}.
                      </span>{" "}
                      {t(section.titleKey)}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="lg:hidden">
              <Accordion type="single" collapsible>
                <AccordionItem value="toc" className="border-krishi-mist dark:border-krishi-dark-border">
                  <AccordionTrigger className="text-base font-semibold text-krishi-ink dark:text-krishi-dark-text">
                    {t("legalCommon.tocTitle")}
                  </AccordionTrigger>
                  <AccordionContent>
                    <ol className="space-y-2">
                      {sections.map((section, index) => (
                        <li key={section.id}>
                          <button
                            type="button"
                            onClick={() => scrollToSection(section.id)}
                            className="w-full text-left text-sm text-krishi-ink/75 hover:text-krishi-leaf dark:text-krishi-dark-text/75 dark:hover:text-krishi-sprout"
                          >
                            {index + 1}. {t(section.titleKey)}
                          </button>
                        </li>
                      ))}
                    </ol>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </aside>

          <div className="min-w-0 max-w-3xl">
            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className={cn(
                  "scroll-mt-24 border-b border-krishi-mist pb-10 last:border-b-0 dark:border-krishi-dark-border",
                  "print:scroll-mt-0 print:break-inside-avoid print:border-black/15 print:pb-6",
                  index > 0 && "pt-10 print:pt-6"
                )}
              >
                <h2 className="text-xl font-semibold tracking-tight text-krishi-ink dark:text-krishi-dark-text sm:text-2xl print:text-black">
                  <span className="font-mono text-base font-normal text-krishi-ink/45 dark:text-krishi-dark-text/45 print:text-black/50">
                    {index + 1}.
                  </span>{" "}
                  {t(section.titleKey)}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-[1.75] text-krishi-ink/85 dark:text-krishi-dark-text/85 print:text-[11pt] print:leading-relaxed print:text-black">
                  {section.paragraphs.map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <footer className="legal-footer-note mt-12 border-t border-krishi-mist pt-8 text-sm text-krishi-ink/65 dark:border-krishi-dark-border dark:text-krishi-dark-text/65 print:mt-8 print:border-black/15 print:text-black/80">
              {t("legalCommon.questionsPrefix")}{" "}
              <Link
                href="/contact"
                className="font-medium text-krishi-leaf underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:focus-visible:ring-offset-krishi-dark-bg print:text-black print:underline"
              >
                {t("legalCommon.contactLink")}
              </Link>
            </footer>
          </div>
        </div>
      </div>
    </Wrapper>
  );
}
