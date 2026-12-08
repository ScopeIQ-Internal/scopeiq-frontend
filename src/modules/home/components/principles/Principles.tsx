import { Sparkles } from 'lucide-react';

import { Reveal } from '@/components/shared/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { SpotlightCard } from '@/components/shared/SpotlightCard';
import { SpotlightIcon } from '@/components/shared/SpotlightIcon';

import { PRINCIPLES } from '../../constants';
import { PrincipleVisual } from './PrincipleVisual';

/** "The ScopeIQ way": baseline, change intelligence and prediction, each with a live diagram. */
export function Principles() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-[clamp(72px,10vw,136px)] sm:px-6 lg:px-8">
      <SectionHeading
        className="mb-[clamp(36px,5vw,64px)]"
        icon={Sparkles}
        eyebrow="The ScopeIQ way"
        title="The deal, the changes and the risk, connected."
        lead="Three ideas run through the product. Each one is a screen you can open, not a promise on a slide."
      />
      <div className="grid gap-4 lg:grid-cols-3">
        {PRINCIPLES.map(({ icon: Icon, title, body, visual }, i) => (
          <Reveal key={title} from="tilt" delay={i * 0.12}>
            <SpotlightCard>
              <SpotlightIcon><Icon /></SpotlightIcon>
              <h3 className="font-mono text-lg font-semibold tracking-[-0.02em]">{title}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground">{body}</p>
              <PrincipleVisual kind={visual} />
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
