'use client';

import { useState } from 'react';

import { AnimatePresence, motion } from 'framer-motion';
import { CircleCheck, Users } from 'lucide-react';

import { Reveal } from '@/components/shared/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { cn } from '@/lib/utils';

import { AUDIENCES } from '../../constants';
import type { AudienceContent } from '../../types';
import { AudiencePreview } from './AudiencePreview';

/** PM / Client toggle with a sliding lime thumb; the copy and the preview swap together. */
export function Audience() {
  const [key, setKey] = useState<AudienceContent['key']>('pm');
  const current = AUDIENCES.find((a) => a.key === key) ?? AUDIENCES[0];

  return (
    <section className="mx-auto max-w-7xl px-4 pb-[clamp(72px,10vw,136px)] sm:px-6 lg:px-8">
      <SectionHeading className="mb-8" icon={Users} eyebrow="Who it's for" title="Built for both sides of the project." />
      <Reveal>
        <div role="tablist" className="mb-8 inline-flex rounded-xl border border-border bg-card p-1">
          {AUDIENCES.map(({ key: k, tab, icon: Icon }) => (
            <button
              key={k}
              role="tab"
              aria-selected={k === key}
              onClick={() => setKey(k)}
              className={cn('relative inline-flex h-11 cursor-pointer items-center gap-2 rounded-[9px] px-4 font-mono text-sm font-semibold transition-colors duration-300', k === key ? 'text-on-lime' : 'text-muted-foreground hover:text-foreground')}
            >
              {k === key && <motion.span layoutId="audience-thumb" className="absolute inset-0 rounded-[9px] bg-lime" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <Icon className="relative size-4" /><span className="relative">{tab}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <div className="grid items-center gap-[clamp(24px,5vw,64px)] md:grid-cols-2">
        <AnimatePresence mode="wait">
          <motion.div key={key} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.4 }}>
            <h3 className="font-mono text-[clamp(22px,2.6vw,30px)] font-bold leading-tight tracking-[-0.04em]">{current.title}</h3>
            <p className="mt-3 max-w-[60ch] text-[clamp(16px,1.5vw,18px)] text-muted-foreground">{current.lead}</p>
            <ul className="mt-6 grid gap-3.5">
              {current.points.map((p, n) => (
                <motion.li key={p.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + n * 0.08 }} className="grid grid-cols-[28px_minmax(0,1fr)] gap-2.5">
                  <CircleCheck className="mt-1 size-[18px] text-[var(--primary)]" />
                  <div><b className="block font-semibold">{p.title}</b><span className="text-[15px] text-muted-foreground">{p.body}</span></div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
        <AudiencePreview audience={key} />
      </div>
    </section>
  );
}
