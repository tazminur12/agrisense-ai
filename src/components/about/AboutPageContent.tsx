import { AboutCta } from "@/components/about/AboutCta";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStats } from "@/components/about/AboutStats";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutTeam } from "@/components/about/AboutTeam";
import { AboutValues } from "@/components/about/AboutValues";

export function AboutPageContent() {
  return (
    <main className="flex flex-1 flex-col overflow-x-hidden">
      <AboutHero />
      <AboutStats />
      <div className="pt-8 sm:pt-12">
        <AboutStory />
      </div>
      <AboutValues />
      <AboutTeam />
      <AboutCta />
    </main>
  );
}
