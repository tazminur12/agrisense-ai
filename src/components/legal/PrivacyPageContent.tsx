"use client";

import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import {
  PRIVACY_LAST_UPDATED,
  getPrivacyBodies,
  privacySectionMeta,
} from "@/lib/legal/privacy-content";
import { useLanguage } from "@/hooks/useLanguage";

export function PrivacyPageContent() {
  const { lang } = useLanguage();
  const bodies = getPrivacyBodies(lang);

  const sections = privacySectionMeta.map((meta) => {
    const body = bodies.find((b) => b.id === meta.id);
    return {
      id: meta.id,
      titleKey: meta.titleKey,
      paragraphs: body?.paragraphs ?? [],
    };
  });

  return (
    <LegalPageLayout
      titleKey="privacyPage.title"
      lastUpdated={PRIVACY_LAST_UPDATED}
      sections={sections}
    />
  );
}
