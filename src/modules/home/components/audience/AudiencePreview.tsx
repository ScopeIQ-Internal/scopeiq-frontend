'use client';

import { useRef } from 'react';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Check } from 'lucide-react';

import { cn } from '@/lib/utils';

import { SAMPLE } from '../../constants';
import type { AudienceContent } from '../../types';
import { StatusPill } from '../ui/StatusPill';

interface AudiencePreviewProps {
  audience: AudienceContent['key'];
}

const ROWS: Record<AudienceContent['key'], [string, string, 'done' | 'now' | 'todo'][]> = {
  pm: [['Discovery & wireframes', 'Apr 12', 'done'], ['Design system', 'Apr 30', 'done'], ['Checkout & payments', 'May 21', 'now'], ['QA and store release', 'Jun 14', 'todo']],
  client: [['14 deliverables', 'v2', 'done'], ['5 milestones', '10 weeks', 'done'], ['Fixed budget', '$24,000', 'done']],
};

/** Phone-sized product preview that tilts as it scrolls past. */
export function AudiencePreview({ audience }: AudiencePreviewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotateY = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [-5, 5]);
  const isPm = audience === 'pm';

  return (
    <div ref={ref} className="[perspective:1200px]">
      <motion.div
        key={audience}
        style={{ rotateY, rotateX }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-3 rounded-3xl border border-border bg-card p-5 shadow-[0_40px_80px_-40px_rgb(0_0_0/.5)]"
      >
        <div className="flex items-center justify-between gap-2 text-[13px] text-muted-foreground">
          <span>{isPm ? 'Milestones' : 'Proposal'} · {SAMPLE.project}</span>
          {isPm ? <span className="font-mono">62%</span> : <StatusPill tone="pending">Awaiting you</StatusPill>}
        </div>
        {isPm && (
          <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
            <motion.i className="block h-full bg-lime" initial={{ width: 0 }} animate={{ width: '62%' }} transition={{ duration: 1.2, delay: 0.2 }} />
          </div>
        )}
        {ROWS[audience].map(([label, meta, state]) => (
          <div key={label} className="grid grid-cols-[20px_minmax(0,1fr)_auto] items-center gap-2.5 border-b border-border py-2.5 text-sm last:border-b-0">
            <span className={cn('size-3 rounded-full border-2 border-border', state === 'done' && 'border-lime bg-lime', state === 'now' && 'iq-ping border-lime')} />
            <span>{label}</span>
            <small className="whitespace-nowrap font-mono text-xs text-muted-foreground">{meta}</small>
          </div>
        ))}
        {!isPm && (
          <div className="flex flex-wrap gap-2 pt-1.5 font-mono text-xs font-semibold">
            <span className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-lime px-3 text-on-lime"><Check className="size-3.5" />Accept</span>
            <span className="inline-flex h-8 items-center rounded-lg border border-border px-3">Request revision</span>
            <span className="inline-flex h-8 items-center rounded-lg border border-border px-3">Reject</span>
          </div>
        )}
      </motion.div>
    </div>
  );
}
