import { FeaturesBenefits, FeaturesStats } from "@/components/features/FeaturesStats";
import { FeatureDetailSections } from "@/components/features/FeatureDetailSections";
import { FeaturesCta } from "@/components/features/FeaturesCta";
import { FeaturesHero } from "@/components/features/FeaturesHero";

export function FeaturesPageContent() {
  return (
    <main className="flex flex-1 flex-col">
      <FeaturesHero />
      <FeaturesStats />
      <FeatureDetailSections />
      <FeaturesBenefits />
      <FeaturesCta />
    </main>
  );
}
