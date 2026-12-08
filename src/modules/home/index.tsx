import { AiSection } from './components/ai/AiSection';
import { Audience } from './components/audience/Audience';
import { DriftTimeline } from './components/drift/DriftTimeline';
import { PainPoints } from './components/drift/PainPoints';
import { FinalCta } from './components/FinalCta';
import { Hero } from './components/hero/Hero';
import { HowItWorks } from './components/how/HowItWorks';
import { ModulesBento } from './components/modules/ModulesBento';
import { Principles } from './components/principles/Principles';
import { ScrollProgress } from './components/ScrollProgress';

/** Marketing home: a scroll-driven story from scope creep to a priced, approved change. */
export function HomeModule() {
  return (
    <div className="flex flex-1 flex-col">
      <ScrollProgress />
      <Hero />
      <DriftTimeline />
      <PainPoints />
      <Principles />
      <HowItWorks />
      <ModulesBento />
      <Audience />
      <AiSection />
      <FinalCta />
    </div>
  );
}
