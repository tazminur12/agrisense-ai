"use client";

import Image from "next/image";
import { contactInfo, contactInfoItems } from "@/components/contact/contact-data";
import { maintenanceSocialLinks } from "@/lib/social-links";
import { useLanguage } from "@/hooks/useLanguage";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  );
}

export function ContactInfoPanel() {
  const { t } = useLanguage();

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-krishi-mist/80 bg-white p-6 shadow-sm dark:border-krishi-dark-border dark:bg-krishi-dark-surface sm:p-7">
        <span className="inline-flex items-center rounded-full border border-krishi-leaf/20 bg-krishi-leaf/8 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-krishi-leaf dark:border-krishi-sprout/25 dark:bg-krishi-sprout/10 dark:text-krishi-sprout">
          {t("contactPage.infoBadge")}
        </span>
        <h2 className="mt-4 text-xl font-bold text-krishi-ink dark:text-krishi-dark-text">
          {t("contactPage.infoTitle")}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-krishi-ink/65 dark:text-krishi-dark-text/65">
          {t("contactPage.infoSubtitle")}
        </p>

        <ul className="mt-6 space-y-4">
          {contactInfoItems.map(({ icon: Icon, labelKey, valueKey, href, value }) => (
            <li
              key={labelKey}
              className="flex gap-4 rounded-xl border border-krishi-mist/60 bg-krishi-rice/40 p-4 dark:border-krishi-dark-border dark:bg-krishi-dark-bg/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-krishi-canopy/10 via-krishi-leaf/15 to-krishi-sprout/10 text-krishi-canopy dark:text-krishi-sprout">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-krishi-ink/50 dark:text-krishi-dark-text/50">
                  {t(labelKey)}
                </p>
                {href ? (
                  <a
                    href={href}
                    className="mt-1 block break-all text-base font-semibold text-krishi-canopy transition-colors hover:text-krishi-leaf dark:text-krishi-sprout dark:hover:text-krishi-sprout/80"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="mt-1 text-base font-medium leading-relaxed text-krishi-ink/85 dark:text-krishi-dark-text/85">
                    {valueKey ? t(valueKey) : value}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-xl border border-krishi-sun/25 bg-krishi-sun/8 px-4 py-4 dark:border-krishi-sun/15 dark:bg-krishi-sun/5">
          <p className="text-sm font-semibold text-krishi-soil dark:text-krishi-sun">
            {t("contactPage.hoursTitle")}
          </p>
          <p className="mt-1 text-sm text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("contactPage.hoursValue")}
          </p>
        </div>

        <div className="mt-6 border-t border-krishi-mist pt-6 dark:border-krishi-dark-border">
          <p className="text-sm font-semibold text-krishi-ink/70 dark:text-krishi-dark-text/70">
            {t("contactPage.socialTitle")}
          </p>
          <div className="mt-3 flex gap-3">
            {maintenanceSocialLinks.map(({ href, labelKey, network }) => {
              const Icon = network === "facebook" ? FacebookIcon : TikTokIcon;
              return (
                <a
                  key={network}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(labelKey)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-krishi-mist bg-white text-krishi-canopy transition-colors hover:border-krishi-leaf hover:bg-krishi-leaf/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-krishi-leaf focus-visible:ring-offset-2 dark:border-krishi-dark-border dark:bg-krishi-dark-bg dark:text-krishi-sprout"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-krishi-mist/80 shadow-sm dark:border-krishi-dark-border">
        <div className="relative aspect-[16/10]">
          <Image
            src={contactInfo.mapImage}
            alt={t(contactInfo.mapAltKey)}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-t from-krishi-canopy/40 via-transparent to-transparent"
          />
        </div>
        <p className="bg-krishi-mist/30 px-4 py-3.5 text-center text-sm text-krishi-ink/60 dark:bg-krishi-dark-surface dark:text-krishi-dark-text/60">
          {t("contactPage.mapCaption")}
        </p>
      </div>
    </div>
  );
}
