"use client";

import Link from "next/link";
import { Leaf } from "lucide-react";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { Separator } from "@/components/ui/separator";
import { useLanguage } from "@/hooks/useLanguage";
import type { TranslationKey } from "@/lib/translations";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  );
}

function FooterColumn({
  titleKey,
  links,
}: {
  titleKey: TranslationKey;
  links: { href: string; labelKey: TranslationKey }[];
}) {
  const { t } = useLanguage();

  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-krishi-sprout">
        {t(titleKey)}
      </h3>
      <ul className="space-y-3">
        {links.map(({ href, labelKey }) => (
          <li key={href + labelKey}>
            <Link
              href={href}
              className="text-sm text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-sprout focus-visible:ring-offset-2 focus-visible:ring-offset-krishi-canopy rounded-sm"
            >
              {t(labelKey)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const productLinks: { href: string; labelKey: TranslationKey }[] = [
  { href: "/features", labelKey: "footer.features" },
  { href: "/pricing", labelKey: "footer.pricing" },
  { href: "/#disease-detection", labelKey: "footer.diseaseDetection" },
  { href: "/marketplace", labelKey: "footer.marketplace" },
];

const companyLinks: { href: string; labelKey: TranslationKey }[] = [
  { href: "/about", labelKey: "footer.about" },
  { href: "/blog", labelKey: "footer.blog" },
  { href: "/#contact", labelKey: "footer.contact" },
  { href: "/careers", labelKey: "footer.careers" },
];

const supportLinks: { href: string; labelKey: TranslationKey }[] = [
  { href: "/help", labelKey: "footer.helpCenter" },
  { href: "/privacy", labelKey: "footer.privacyPolicy" },
  { href: "/terms", labelKey: "footer.termsOfService" },
  { href: "/faq", labelKey: "footer.faq" },
];

const socialLinks = [
  {
    href: "https://facebook.com",
    labelKey: "footer.facebook" as TranslationKey,
    icon: FacebookIcon,
  },
  {
    href: "https://youtube.com",
    labelKey: "footer.youtube" as TranslationKey,
    icon: YoutubeIcon,
  },
  {
    href: "https://tiktok.com",
    labelKey: "footer.tiktok" as TranslationKey,
    icon: TikTokIcon,
  },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-krishi-canopy text-white dark:bg-[#0a1510]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-sprout focus-visible:ring-offset-2 focus-visible:ring-offset-krishi-canopy"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-krishi-sprout">
                <Leaf className="h-5 w-5" />
              </div>
              <span className="text-lg font-semibold">{t("brand.name")}</span>
            </Link>
            <p className="text-sm leading-relaxed text-white/75">
              {t("brand.taglineShort")}
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ href, labelKey, icon: Icon }) => (
                <a
                  key={labelKey}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(labelKey)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-sprout"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn titleKey="footer.product" links={productLinks} />
          <FooterColumn titleKey="footer.company" links={companyLinks} />
          <FooterColumn titleKey="footer.support" links={supportLinks} />
        </div>

        <Separator className="my-8 bg-white/15" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-white/60">{t("footer.copyright")}</p>
          <LanguageToggle variant="onDark" />
        </div>
      </div>
    </footer>
  );
}
