import { DemoSection } from "@/components/how-it-works/DemoSection";
import { HowItWorksCta } from "@/components/how-it-works/HowItWorksCta";
import { HowItWorksHero } from "@/components/how-it-works/HowItWorksHero";
import { HowItWorksQuickStats } from "@/components/how-it-works/HowItWorksQuickStats";
import { HowItWorksTips } from "@/components/how-it-works/HowItWorksTips";
import { PlatformJourney } from "@/components/how-it-works/PlatformJourney";
import { ProcessSteps } from "@/components/how-it-works/ProcessSteps";

export function HowItWorksPageContent() {
  return (
    <main className="flex flex-1 flex-col overflow-x-hidden">
      <HowItWorksHero />
      <HowItWorksQuickStats />
      <div className="pt-8 sm:pt-12">
        <ProcessSteps />
      </div>
      <DemoSection />
      <PlatformJourney />
      <HowItWorksTips />
      <HowItWorksCta />
    </main>
  );
}
