import { Quote, UsersRound } from 'lucide-react';

import { Reveal } from '@/components/shared/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { SpotlightCard } from '@/components/shared/SpotlightCard';

import { FOUNDER, TEAM } from '../constants';
import { InitialsAvatar } from './InitialsAvatar';

/** Founder feature card followed by the rest of the team. */
export function TeamSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-[clamp(72px,10vw,120px)] sm:px-6 lg:px-8">
      <SectionHeading className="mb-10" icon={UsersRound} eyebrow="The team" title="Small on purpose. Close to the work." />
      <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
        <Reveal from="left">
          <SpotlightCard className="grid h-full content-between gap-8 p-[clamp(22px,3vw,36px)]">
            <div className="flex flex-wrap items-center gap-5">
              <InitialsAvatar initials={FOUNDER.initials} lead className="size-20 text-2xl" />
              <div>
                <p className="font-mono text-[clamp(22px,2.4vw,28px)] font-bold tracking-[-0.04em]">{FOUNDER.name}</p>
                <p className="font-mono text-sm font-semibold text-[var(--primary)]">{FOUNDER.role}</p>
              </div>
            </div>
            <blockquote className="relative border-l-2 border-lime pl-5 text-[clamp(16px,1.6vw,19px)] leading-relaxed">
              <Quote className="absolute -left-3 -top-3 size-6 rounded bg-card p-0.5 text-[var(--primary)]" />
              {FOUNDER.quote}
            </blockquote>
            <p className="text-[15px] text-muted-foreground">{FOUNDER.focus}</p>
          </SpotlightCard>
        </Reveal>
        <div className="grid gap-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} from="right" delay={i * 0.1}>
              <SpotlightCard className="flex items-center gap-4 p-5">
                <InitialsAvatar initials={m.initials} className="size-14 text-base transition-colors duration-300 group-hover/spot:border-transparent group-hover/spot:bg-lime group-hover/spot:text-on-lime" />
                <div>
                  <p className="font-mono text-[17px] font-semibold tracking-[-0.02em]">{m.name}</p>
                  <p className="text-sm font-medium text-[var(--primary)]">{m.role}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{m.focus}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
