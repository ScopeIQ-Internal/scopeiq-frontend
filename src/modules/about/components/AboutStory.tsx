import { Compass } from 'lucide-react';

import { Reveal } from '@/components/shared/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { SpotlightCard } from '@/components/shared/SpotlightCard';
import { SpotlightIcon } from '@/components/shared/SpotlightIcon';

import { BELIEFS, STORY } from '../constants';

/** Why ScopeIQ exists, and the three rules the product is built on. */
export function AboutStory() {
  return (
    <section className="border-y border-border bg-card/40 py-[clamp(72px,10vw,120px)]">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
        <div>
          <SectionHeading icon={Compass} eyebrow={STORY.eyebrow} title={STORY.title} />
          {STORY.paragraphs.map((p, i) => (
            <Reveal key={p} delay={0.1 + i * 0.1}>
              <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-muted-foreground">{p}</p>
            </Reveal>
          ))}
        </div>
        <div className="grid content-start gap-4">
          {BELIEFS.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} from="tilt" delay={i * 0.12}>
              <SpotlightCard className="grid grid-cols-[44px_minmax(0,1fr)] gap-4 p-5">
                <SpotlightIcon className="mb-0"><Icon /></SpotlightIcon>
                <div>
                  <h3 className="font-mono text-lg font-semibold tracking-[-0.02em]">{title}</h3>
                  <p className="mt-1 text-[15px] text-muted-foreground">{body}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
