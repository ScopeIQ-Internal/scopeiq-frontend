import { AboutCta } from './components/AboutCta';
import { AboutHero } from './components/AboutHero';
import { AboutRoadmap } from './components/AboutRoadmap';
import { AboutStory } from './components/AboutStory';
import { TeamSection } from './components/TeamSection';

/** About: the team behind ScopeIQ, why it exists and where it is going. */
export function AboutModule() {
  return (
    <div className="flex flex-1 flex-col">
      <AboutHero />
      <TeamSection />
      <AboutStory />
      <AboutRoadmap />
      <AboutCta />
    </div>
  );
}
