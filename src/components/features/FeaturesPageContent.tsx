import {
  FeatureDetailSections,
  FeaturesOverview,
} from "@/components/features/FeatureDetailSections";
import { FeaturesBenefits } from "@/components/features/FeaturesBenefits";
import { FeaturesCta } from "@/components/features/FeaturesCta";
import { FeaturesHero } from "@/components/features/FeaturesHero";
import { FeaturesStats } from "@/components/features/FeaturesStats";
import { FeaturesStickyNav } from "@/components/features/FeaturesStickyNav";

export function FeaturesPageContent() {
  return (
    <main className="flex flex-1 flex-col overflow-x-hidden">
      <FeaturesHero />
      <FeaturesStats />
      <div className="pt-8 sm:pt-12">
        <FeaturesOverview />
      </div>
      <FeaturesStickyNav />
      <FeatureDetailSections />
      <FeaturesBenefits />
      <FeaturesCta />
    </main>
  );
}
