"use client";

import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import {
  TERMS_LAST_UPDATED,
  getTermsBodies,
  termsSectionMeta,
} from "@/lib/legal/terms-content";
import { useLanguage } from "@/hooks/useLanguage";

export function TermsPageContent() {
  const { lang } = useLanguage();
  const bodies = getTermsBodies(lang);

  const sections = termsSectionMeta.map((meta) => {
    const body = bodies.find((b) => b.id === meta.id);
    return {
      id: meta.id,
      titleKey: meta.titleKey,
      paragraphs: body?.paragraphs ?? [],
    };
  });

  return (
    <LegalPageLayout
      titleKey="termsPage.title"
      lastUpdated={TERMS_LAST_UPDATED}
      sections={sections}
    />
  );
}
