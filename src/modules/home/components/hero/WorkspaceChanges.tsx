'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

import { cn } from '@/lib/utils';

import { SAMPLE } from '../../constants';
import { homeHelper } from '../../helpers/homeHelper';
import { AnimatedNumber } from '../ui/AnimatedNumber';
import { StatusPill } from '../ui/StatusPill';

interface WorkspaceChangesProps {
  step: number;
}

const ROW = 'grid gap-1.5 rounded-xl border border-border bg-card px-3.5 py-3';

/** Main column of the workspace preview: baseline figures and the change-request list. */
export function WorkspaceChanges({ step }: WorkspaceChangesProps) {
  const approved = step >= 4;
  const kv: [string, React.ReactNode][] = [
    ['Scope items', <AnimatedNumber key="i" value={approved ? SAMPLE.items + 1 : SAMPLE.items} />],
    ['Budget', <AnimatedNumber key="b" value={approved ? SAMPLE.budget + 3400 : SAMPLE.budget} format={homeHelper.money} />],
    ['Launch', homeHelper.launchDate(approved ? 6 : 0)],
  ];

  return (
    <div className="grid content-start gap-3 p-3.5 sm:p-5">
      <div className="grid grid-cols-3 gap-2.5">
        {kv.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-border bg-surface-2 px-2.5 py-2 sm:px-3.5 sm:py-2.5">
            <small className="block text-xs text-muted-foreground">{label}</small>
            <b className={cn('font-mono text-[15px] font-medium tracking-[-0.03em] transition-colors duration-500 sm:text-lg', approved && 'text-[var(--primary)]')}>{value}</b>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
        <span>Change requests</span>
        <span className="truncate font-mono">baseline · proposal v2 accepted</span>
      </div>

      <AnimatePresence initial={false}>
        {step > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className={cn(ROW, 'transition-shadow duration-500', step <= 3 && 'border-[color-mix(in_oklab,var(--primary)_60%,var(--border))] shadow-[0_0_0_4px_color-mix(in_oklab,var(--brand-lime)_12%,transparent)]')}>
              <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                Add Apple Pay at checkout <StatusPill tone={approved ? 'ok' : 'pending'}>{approved ? 'Approved' : 'Pending'}</StatusPill>
              </div>
              <p className="text-[12.5px] text-muted-foreground">Requested by the client · just now · Addition</p>
              <div className="flex min-h-7 flex-wrap items-center gap-2">
                {step === 2 && <div className="iq-shimmer h-7 w-52 max-w-full rounded-lg" />}
                {step >= 3 && ['+6 days', '+$3,400', '2 modules'].map((t, i) => (
                  <motion.span key={t} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-md border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-xs">{t}</motion.span>
                ))}
              </div>
              {approved ? (
                <p className="text-[12.5px] text-muted-foreground">Decision note: approved, launch moves to {homeHelper.launchDate(6)}.</p>
              ) : (
                <div className="flex gap-2">
                  <span className={cn('inline-flex h-8 items-center gap-1.5 rounded-lg bg-lime px-3 font-mono text-xs font-semibold text-on-lime', step === 3 && 'iq-ping')}><Check className="size-3.5" />Approve</span>
                  <span className="inline-flex h-8 items-center rounded-lg border border-border px-3 font-mono text-xs font-semibold">Discuss</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={ROW}>
        <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">Dark mode for settings <StatusPill tone="ok">Approved</StatusPill></div>
        <p className="text-[12.5px] text-muted-foreground">Requested by the client · 4 days ago · +2 days, +$900</p>
      </div>
      <div className={cn(ROW, 'hidden sm:grid')}>
        <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">Remove social login <StatusPill>Withdrawn</StatusPill></div>
        <p className="text-[12.5px] text-muted-foreground">Requested by the PM · last week</p>
      </div>
    </div>
  );
}
