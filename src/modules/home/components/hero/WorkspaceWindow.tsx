'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Activity, BellRing, Flag, GitPullRequestArrow, LayoutGrid, MessagesSquare, Sparkles, Ticket } from 'lucide-react';

import { cn } from '@/lib/utils';

import { SAMPLE } from '../../constants';
import { WorkspaceChanges } from './WorkspaceChanges';
import { WorkspaceInsights } from './WorkspaceInsights';

interface WorkspaceWindowProps {
  step: number;
}

const NAV = [
  { icon: LayoutGrid, label: 'Overview' },
  { icon: GitPullRequestArrow, label: 'Scope & changes', on: true },
  { icon: Flag, label: 'Milestones' },
  { icon: Ticket, label: 'Tickets' },
  { icon: MessagesSquare, label: 'Chat' },
  { icon: Activity, label: 'Activity' },
  { icon: Sparkles, label: 'AI insights' },
];

/** Full ScopeIQ project workspace preview, played by the hero's scroll story. */
export function WorkspaceWindow({ step }: WorkspaceWindowProps) {
  return (
    <div className="iq-beam relative overflow-hidden rounded-[18px] border border-border bg-card shadow-[0_50px_120px_-40px_rgb(0_0_0/.55)]">
      <div className="flex h-[46px] items-center gap-3.5 border-b border-border px-4 text-[13px] text-muted-foreground">
        <span className="flex gap-1.5">{[0, 1, 2].map((i) => <i key={i} className="size-2.5 rounded-full bg-border" />)}</span>
        <span className="font-semibold text-foreground">{SAMPLE.project}</span>
        <span className="hidden sm:inline">/ Scope &amp; changes</span>
        <span className="ml-auto hidden sm:flex">
          <span className="grid size-[26px] place-items-center rounded-full border-2 border-card bg-lime font-mono text-[10px] font-semibold text-on-lime">PM</span>
          <span className="-ml-1.5 grid size-[26px] place-items-center rounded-full border-2 border-card bg-muted font-mono text-[10px] font-semibold">CL</span>
        </span>
      </div>
      <div className="grid md:grid-cols-[minmax(0,1fr)_250px] lg:grid-cols-[196px_minmax(0,1fr)_290px]">
        <nav className="hidden content-start gap-0.5 border-r border-border p-2.5 text-sm lg:grid" aria-hidden="true">
          {NAV.map(({ icon: Icon, label, on }) => (
            <span key={label} className={cn('flex h-[38px] items-center gap-2.5 rounded-lg px-2.5 text-muted-foreground', on && 'bg-surface-2 font-semibold text-foreground [&_svg]:text-[var(--primary)]')}>
              <Icon className="size-[18px]" />{label}
            </span>
          ))}
        </nav>
        <WorkspaceChanges step={step} />
        <WorkspaceInsights step={step} />
      </div>
      <AnimatePresence>
        {step === 5 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute inset-x-3 bottom-3 z-10 flex items-center gap-2.5 rounded-xl bg-foreground px-3.5 py-2.5 text-[13px] font-medium text-background sm:inset-x-auto sm:right-[18px]"
          >
            <BellRing className="size-4" /> Client notified of the new launch date
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
