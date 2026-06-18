import { FeaturesGrid } from "@/components/landing/FeaturesGrid";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { PricingPreviewSection } from "@/components/landing/PricingPreviewSection";
import { ProblemStrip } from "@/components/landing/ProblemStrip";
import { StatsBar } from "@/components/landing/StatsBar";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";

export default function LandingPage() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <StatsBar />
      <ProblemStrip />
      <FeaturesGrid />
      <HowItWorksSection />
      <TestimonialsSection />
      <PricingPreviewSection />
      <FinalCtaSection />
    </main>
  );
}
