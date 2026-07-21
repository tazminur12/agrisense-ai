"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Leaf, Mail, Phone } from "lucide-react";
import { toast } from "sonner";
import { FooterWaveDivider } from "@/components/layout/FooterWaveDivider";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-krishi-sprout/90">
        {t(titleKey)}
      </h3>
      <ul className="space-y-2.5">
        {links.map(({ href, labelKey }) => (
          <li key={href + labelKey}>
            <Link
              href={href}
              className="inline-flex text-sm text-white/72 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-sprout focus-visible:ring-offset-2 focus-visible:ring-offset-krishi-canopy rounded-sm"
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
  { href: "/features", labelKey: "footer.diseaseDetection" },
  { href: "/marketplace", labelKey: "footer.marketplace" },
];

const companyLinks: { href: string; labelKey: TranslationKey }[] = [
  { href: "/about", labelKey: "footer.about" },
  { href: "/partners", labelKey: "footer.partners" },
  { href: "/case-studies", labelKey: "footer.caseStudies" },
  { href: "/blog", labelKey: "footer.blog" },
  { href: "/contact", labelKey: "footer.contact" },
  { href: "/how-it-works", labelKey: "footer.howItWorks" },
];

const supportLinks: { href: string; labelKey: TranslationKey }[] = [
  { href: "/demo", labelKey: "footer.liveDemo" },
  { href: "/roi-calculator", labelKey: "footer.roiCalculator" },
  { href: "/security", labelKey: "footer.security" },
  { href: "/contact", labelKey: "footer.helpCenter" },
  { href: "/privacy", labelKey: "footer.privacyPolicy" },
  { href: "/terms", labelKey: "footer.termsOfService" },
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

function FooterNewsletter() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      toast.success(t("footer.newsletterSuccess"));
      setEmail("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-white/12 bg-white/6 p-6 backdrop-blur-sm sm:p-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10">
        <div>
          <h3 className="text-lg font-semibold text-white">
            {t("footer.newsletterTitle")}
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/70">
            {t("footer.newsletterSubtitle")}
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-2.5 sm:flex-row lg:max-w-md"
        >
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("footer.emailPlaceholder")}
            autoComplete="email"
            className="h-11 border-white/15 bg-white/10 text-white placeholder:text-white/45 focus-visible:ring-krishi-sprout"
            required
          />
          <Button
            type="submit"
            disabled={loading}
            className="h-11 shrink-0 gap-1.5 bg-krishi-sun text-krishi-ink hover:bg-krishi-sun/90"
          >
            {t("footer.subscribe")}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative mt-auto">
      <FooterWaveDivider />

      <div className="bg-krishi-canopy text-white dark:bg-[#0a1510]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <FooterNewsletter />

          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            <div className="space-y-5 lg:col-span-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-sprout focus-visible:ring-offset-2 focus-visible:ring-offset-krishi-canopy"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-krishi-sprout shadow-sm">
                  <Leaf className="h-5 w-5" />
                </div>
                <span className="text-xl font-semibold">{t("brand.name")}</span>
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-white/72">
                {t("footer.brandDescription")}
              </p>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-krishi-sprout/90">
                  {t("footer.contactLabel")}
                </p>
                <a
                  href="mailto:hello@agrisense.ai"
                  className="flex items-center gap-2.5 text-sm text-white/75 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-krishi-sprout" />
                  {t("footer.contactEmail")}
                </a>
                <a
                  href="tel:+8801700000000"
                  className="flex items-center gap-2.5 text-sm text-white/75 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-krishi-sprout" />
                  {t("footer.contactPhone")}
                </a>
              </div>

              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-krishi-sprout/90">
                  {t("footer.followUs")}
                </p>
                <div className="flex items-center gap-2.5">
                  {socialLinks.map(({ href, labelKey, icon: Icon }) => (
                    <a
                      key={labelKey}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t(labelKey)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/8 text-white/80 transition-all hover:border-white/25 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-sprout"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-8 sm:col-span-1 sm:grid-cols-3 lg:col-span-8">
              <FooterColumn titleKey="footer.product" links={productLinks} />
              <FooterColumn titleKey="footer.company" links={companyLinks} />
              <FooterColumn titleKey="footer.support" links={supportLinks} />
            </div>
          </div>

          <Separator className="my-10 bg-white/12" />

          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-center text-sm text-white/55 sm:text-left">
              {t("footer.copyright")}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <Link
                href="/privacy"
                className="text-sm text-white/60 transition-colors hover:text-white"
              >
                {t("footer.privacyPolicy")}
              </Link>
              <Link
                href="/terms"
                className="text-sm text-white/60 transition-colors hover:text-white"
              >
                {t("footer.termsOfService")}
              </Link>
              <LanguageToggle variant="onDark" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
