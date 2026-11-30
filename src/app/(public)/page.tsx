import { FeaturesGrid } from "@/components/landing/FeaturesGrid";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { LandingExploreStrip } from "@/components/landing/LandingExploreStrip";
import { LandingTrustBar } from "@/components/landing/LandingTrustBar";
import { PartnersStrip } from "@/components/landing/PartnersStrip";
import { PricingPreviewSection } from "@/components/landing/PricingPreviewSection";
import { ProblemStrip } from "@/components/landing/ProblemStrip";
import { StatsBar } from "@/components/landing/StatsBar";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";

export default function LandingPage() {
  return (
    <main className="flex flex-1 flex-col overflow-x-hidden">
      <HeroSection />
      <StatsBar />
      <div className="pt-10 sm:pt-14">
        <PartnersStrip />
      </div>
      <ProblemStrip />
      <FeaturesGrid />
      <HowItWorksSection />
      <LandingExploreStrip />
      <TestimonialsSection />
      <PricingPreviewSection />
      <LandingTrustBar />
      <FinalCtaSection />
    </main>
  );
}
