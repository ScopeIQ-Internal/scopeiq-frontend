'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Check, GitPullRequestArrow } from 'lucide-react';

import { homeHelper } from '../../helpers/homeHelper';
import type { LiveRequest } from '../../types';
import { StatusPill } from '../ui/StatusPill';
import type { LivePhase } from './useHeroLoop';

interface LiveRequestCardProps {
  request: LiveRequest;
  phase: LivePhase;
  cycle: number;
}

/** The change request at the centre of the hero: arrives, gets priced, gets approved. */
export function LiveRequestCard({ request, phase, cycle }: LiveRequestCardProps) {
  const approved = phase === 3;
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[color-mix(in_oklab,var(--primary)_45%,var(--border))] bg-card/95 p-5 shadow-[0_30px_60px_-30px_rgb(0_0_0/.55)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-2 font-mono font-semibold text-[var(--primary)]">
          <GitPullRequestArrow className="size-4" /> Change request
        </span>
        <StatusPill tone={approved ? 'ok' : 'pending'}>{approved ? 'Approved' : 'Pending'}</StatusPill>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={cycle}
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[17px] font-semibold tracking-[-0.02em]">{request.title}</p>
          <p className="mt-1 text-[13px] text-muted-foreground">Requested by the client · just now · {request.kind}</p>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 flex min-h-8 flex-wrap items-center gap-2">
        {phase === 1 && <div className="iq-shimmer h-8 w-56 max-w-full rounded-lg" />}
        {phase >= 2 && [`+${request.days} days`, `+${homeHelper.money(request.budget)}`, `${request.modules} module${request.modules > 1 ? 's' : ''}`].map((t, i) => (
          <motion.span
            key={`${cycle}-${t}`}
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="rounded-lg border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs"
          >
            {t}
          </motion.span>
        ))}
        {phase === 0 && <span className="text-[13px] text-muted-foreground">Waiting for an estimate…</span>}
      </div>

      <div className="mt-4 flex items-center gap-2">
        <span className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3 font-mono text-xs font-semibold transition-all duration-300 ${approved ? 'bg-success/15 text-success' : 'bg-lime text-on-lime'} ${phase === 2 ? 'iq-ping' : ''}`}>
          <Check className="size-3.5" /> {approved ? 'Approved by PM' : 'Approve'}
        </span>
        {!approved && <span className="inline-flex h-9 items-center rounded-lg border border-border px-3 font-mono text-xs font-semibold">Discuss</span>}
      </div>

      <AnimatePresence>
        {approved && (
          <motion.span
            initial={{ opacity: 0, scale: 1.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: -10 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18 }}
            className="absolute right-5 top-14 rounded-lg border-[3px] border-success px-3 py-1 font-mono text-lg font-bold text-success"
          >
            APPROVED
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
