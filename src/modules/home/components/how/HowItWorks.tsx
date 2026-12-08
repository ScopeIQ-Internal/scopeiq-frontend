'use client';

import { motion } from 'framer-motion';
import { Check, Route } from 'lucide-react';

import { SectionHeading } from '@/components/shared/SectionHeading';
import { usePinnedProgress } from '@/hooks/use-pinned-progress';
import { cn } from '@/lib/utils';

import { FLOW_STEPS } from '../../constants';
import { homeHelper } from '../../helpers/homeHelper';
import { HowScreen } from './HowScreen';

/** Pinned walkthrough: a step list beside one device that changes screen as you scroll. */
export function HowItWorks() {
  const { ref, progress, value } = usePinnedProgress<HTMLElement>();
  const x = homeHelper.clamp(value) * FLOW_STEPS.length;
  const active = Math.min(FLOW_STEPS.length - 1, Math.floor(x));

  return (
    <section ref={ref} id="how" className="relative h-[420vh] lg:h-[460vh]">
      <div className="sticky top-0 mx-auto grid h-svh max-w-[1340px] content-start items-center gap-4 overflow-hidden px-4 pb-6 pt-20 sm:px-6 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:content-center lg:gap-[clamp(24px,5vw,72px)] lg:px-8">
        <div>
          <SectionHeading still icon={Route} eyebrow="How it works" title="From proposal to delivery, in one flow." className="mb-5" />
          <div className="mb-1 flex gap-1.5 lg:hidden">
            {FLOW_STEPS.map((s, i) => (
              <i key={s.title} className="relative h-1 flex-1 overflow-hidden rounded bg-border">
                <b className="absolute inset-0 origin-left bg-lime" style={{ transform: `scaleX(${homeHelper.clamp(x - i)})` }} />
              </i>
            ))}
          </div>
          <ol className="relative grid gap-1.5 lg:pl-[34px]">
            <span className="absolute bottom-3.5 left-[11px] top-3.5 hidden w-0.5 bg-border lg:block">
              <motion.i style={{ scaleY: progress }} className="absolute inset-0 origin-top bg-lime" />
            </span>
            {FLOW_STEPS.map((s, i) => (
              <li key={s.title} className={cn('relative py-3 transition-opacity duration-500', i === active ? 'block opacity-100' : 'hidden opacity-40 lg:block')}>
                <span className={cn('absolute -left-[34px] top-3.5 hidden size-6 place-items-center rounded-full border-2 border-border bg-background transition-all duration-500 lg:grid', i <= active && 'border-lime bg-lime text-on-lime')}>
                  <Check className="size-3" strokeWidth={3} />
                </span>
                <span className="font-mono text-xs font-semibold text-[var(--primary)]">{s.who}</span>
                <h3 className="font-mono text-lg font-semibold tracking-[-0.02em]">{s.title}</h3>
                <div className={cn('grid transition-all duration-500', i === active ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                  <p className="overflow-hidden text-[15px] text-muted-foreground">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative h-[min(420px,54svh)] overflow-hidden rounded-[18px] border border-border bg-card shadow-[0_40px_90px_-40px_rgb(0_0_0/.5)] lg:h-[min(480px,62svh)]">
          <div className="relative z-10 flex h-[46px] items-center gap-3.5 border-b border-border bg-card px-4 text-[13px]">
            <span className="flex gap-1.5">{[0, 1, 2].map((d) => <i key={d} className="size-2.5 rounded-full bg-border" />)}</span>
            <span className="font-semibold">{FLOW_STEPS[active].screenTitle}</span>
          </div>
          {FLOW_STEPS.map((s, i) => (
            <div
              key={s.title}
              className={cn(
                'absolute inset-x-0 bottom-0 top-[46px] grid content-start gap-3 p-[clamp(16px,2.4vw,26px)]',
                i === active ? 'translate-y-0 opacity-100 transition-all delay-150 duration-500' : 'pointer-events-none translate-y-6 opacity-0 transition-all duration-200',
              )}
            >
              <HowScreen index={i} lp={homeHelper.clamp(x - i)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
