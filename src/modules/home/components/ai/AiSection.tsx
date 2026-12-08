'use client';

import { useRef } from 'react';

import { useInView } from 'framer-motion';
import { Info } from 'lucide-react';

import { Reveal } from '@/components/shared/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { SpotlightIcon } from '@/components/shared/SpotlightIcon';

import { AI_COPY, AI_SIGNALS } from '../../constants';
import { AnimatedNumber } from '../ui/AnimatedNumber';
import { HealthRing } from '../ui/HealthRing';
import { RiskSimulator } from './RiskSimulator';

/** Always-dark AI band: a health ring that fills on arrival, the simulator and the signal list. */
export function AiSection() {
  const ringRef = useRef<HTMLDivElement>(null);
  const seen = useInView(ringRef, { once: true, margin: '0px 0px -20% 0px' });
  const health = seen ? 78 : 0;

  return (
    <section id="ai" className="dark relative scroll-mt-16 overflow-hidden bg-background py-[clamp(72px,10vw,136px)] text-foreground">
      <div className="iq-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_60%_at_70%_30%,#000,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-[clamp(36px,5vw,56px)] grid items-center gap-8 md:grid-cols-[minmax(0,1.2fr)_auto]">
          <SectionHeading icon={AI_COPY.icon} eyebrow={AI_COPY.eyebrow} title={AI_COPY.title} lead={AI_COPY.lead} />
          <div ref={ringRef} className="relative mx-auto aspect-square w-[clamp(150px,18vw,210px)]">
            <HealthRing value={health} strokeWidth={7} className="size-full" trackClassName="stroke-muted" />
            <div className="absolute inset-0 grid place-content-center text-center">
              <AnimatedNumber value={health} duration={1.4} className="font-mono text-[clamp(34px,4vw,48px)] font-semibold leading-none tracking-[-0.05em]" />
              <small className="text-xs text-muted-foreground">Health score</small>
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <Reveal from="left"><RiskSimulator /></Reveal>
          <div className="grid content-start gap-3">
            {AI_SIGNALS.map(({ icon: Icon, title, body, soon }, i) => (
              <Reveal key={title} from="right" delay={i * 0.08}>
                <div className="group/spot grid grid-cols-[42px_minmax(0,1fr)] gap-3.5 rounded-[14px] border border-border bg-card p-[18px]">
                  <SpotlightIcon className="mb-0 size-[42px]"><Icon /></SpotlightIcon>
                  <div>
                    <h3 className="font-mono text-[17px] font-semibold tracking-[-0.02em]">
                      {title}
                      {soon && <span className="ml-1.5 whitespace-nowrap rounded-full border border-warning/40 px-2 py-0.5 align-[2px] font-mono text-[11px] text-warning">In development</span>}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal>
          <p className="mt-5 flex items-start gap-2.5 text-sm text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0" />{AI_COPY.honesty}</p>
        </Reveal>
      </div>
    </section>
  );
}
