'use client';

import { useRef } from 'react';

import { motion, useScroll } from 'framer-motion';
import { MapIcon } from 'lucide-react';

import { Reveal } from '@/components/shared/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { cn } from '@/lib/utils';

import { ROADMAP } from '../constants';

/** Live / Next / Later timeline whose line draws as you scroll through it. */
export function AboutRoadmap() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 50%'] });

  return (
    <section className="mx-auto max-w-4xl px-4 py-[clamp(72px,10vw,120px)] sm:px-6">
      <SectionHeading className="mb-10" icon={MapIcon} eyebrow="Where we are" title="What is live today, and what comes next." />
      <div ref={ref} className="relative grid gap-3 pl-10">
        <span className="absolute bottom-4 left-[11px] top-4 w-0.5 bg-border">
          <motion.i style={{ scaleY: scrollYProgress }} className="absolute inset-0 origin-top bg-lime" />
        </span>
        {ROADMAP.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.08}>
            <div className="relative rounded-2xl border border-border bg-card p-5">
              <span className={cn('absolute -left-[38px] top-6 size-5 rounded-full border-2', r.stage === 'Live' ? 'border-lime bg-lime' : 'border-border bg-background')} />
              <span className={cn('font-mono text-xs font-semibold', r.stage === 'Live' ? 'text-[var(--primary)]' : 'text-muted-foreground')}>{r.stage}</span>
              <h3 className="font-mono text-lg font-semibold tracking-[-0.02em]">{r.title}</h3>
              <p className="mt-1 text-[15px] text-muted-foreground">{r.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
