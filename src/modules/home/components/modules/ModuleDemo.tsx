'use client';

import { motion } from 'framer-motion';
import { History } from 'lucide-react';

import { cn } from '@/lib/utils';

import { ACTIVITY_FEED } from '../../constants';
import type { ModuleDemoKind } from '../../types';

interface ModuleDemoProps {
  kind: ModuleDemoKind;
}

const BOX = 'relative mt-4 min-h-[112px] overflow-hidden rounded-xl border border-border bg-surface-2 p-3 text-[12.5px]';
const inView = { once: true, margin: '0px 0px -10% 0px' } as const;

/** Tiny looping (or scroll-triggered) illustration under each product module. */
export function ModuleDemo({ kind }: ModuleDemoProps) {
  switch (kind) {
    case 'proposal':
      return (
        <div className={BOX}>
          {[60, 92, 78, 40].map((w, n) => (
            <i key={w} className="iq-write my-2 block h-[7px] rounded bg-muted-foreground/40" style={{ width: `${w}%`, animationDelay: `${n * 0.25}s` }} />
          ))}
          <span className="iq-popin absolute bottom-2.5 right-3 rounded-full bg-lime px-2.5 py-1 font-mono text-[11px] font-semibold text-on-lime">Accepted by client</span>
        </div>
      );
    case 'milestones':
      return (
        <div className={cn(BOX, 'grid content-start gap-2.5')}>
          {([['Discovery', 100], ['Design', 100], ['Payments', 55], ['Release', 8]] as const).map(([label, w], n) => (
            <div key={label} className="grid grid-cols-[80px_minmax(0,1fr)] items-center gap-2.5 text-muted-foreground">
              <span>{label}</span>
              <span className="h-1.5 overflow-hidden rounded-full bg-border">
                <motion.i className="block h-full bg-lime" initial={{ width: 0 }} whileInView={{ width: `${w}%` }} viewport={inView} transition={{ duration: 1.2, delay: n * 0.15, ease: [0.22, 1, 0.36, 1] }} />
              </span>
            </div>
          ))}
        </div>
      );
    case 'scope':
      return (
        <div className={cn(BOX, 'grid content-start gap-1.5 font-mono text-xs')}>
          {([['+ Apple Pay at checkout', 'bg-success/15 text-success'], ['~ Onboarding: 3 → 4 screens', 'bg-warning/15 text-warning'], ['− Social login', 'bg-destructive/15 text-destructive line-through']] as const).map(([t, c], n) => (
            <motion.div key={t} className={cn('rounded-md px-2.5 py-1.5', c)} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={inView} transition={{ delay: 0.2 + n * 0.2 }}>{t}</motion.div>
          ))}
        </div>
      );
    case 'tickets':
      return (
        <div className={BOX}>
          <div className="grid h-[88px] grid-cols-2 gap-2.5 font-mono text-[10.5px] text-muted-foreground">
            <div className="relative rounded-lg border border-dashed border-border p-1.5">Open
              <span className="iq-ticket absolute inset-x-1.5 top-6 rounded-md border border-border bg-card px-2 py-1.5 font-sans text-[11.5px] text-foreground">Receipt shows order no.</span>
            </div>
            <div className="rounded-lg border border-dashed border-border p-1.5">Resolved</div>
          </div>
        </div>
      );
    case 'chat':
      return (
        <div className={cn(BOX, 'grid content-start gap-2')}>
          {['Is checkout on track?', 'Yes, demo on Thursday.', 'Perfect, thanks!'].map((t, n) => (
            <span key={t} className={cn('iq-chat max-w-[85%] rounded-[10px] px-2.5 py-1.5', n % 2 ? 'justify-self-end bg-lime text-on-lime' : 'border border-border bg-card')} style={{ animationDelay: `${n * 0.9}s` }}>{t}</span>
          ))}
        </div>
      );
    case 'activity':
      return (
        <div className={cn(BOX, 'iq-fade-y h-[112px]')}>
          <ul className="iq-feed grid gap-2">
            {[...ACTIVITY_FEED, ...ACTIVITY_FEED].map((a, n) => (
              <li key={n} className="flex items-center gap-2 text-muted-foreground">
                <History className="size-3.5 text-[var(--primary)]" /><span><b className="font-medium text-foreground">{a.who}</b> · {a.what}</span>
              </li>
            ))}
          </ul>
        </div>
      );
  }
}
