'use client';

import { motion } from 'framer-motion';
import { Check, CreditCard, Flag, FolderKanban, Send, Smartphone, Wallet } from 'lucide-react';

import { cn } from '@/lib/utils';

import { SAMPLE } from '../../constants';
import { homeHelper } from '../../helpers/homeHelper';
import { HealthRing } from '../ui/HealthRing';
import { StatusPill } from '../ui/StatusPill';

interface HowScreenProps {
  index: number;
  /** 0..1 progress through this step. */
  lp: number;
}

const { clamp, money } = homeHelper;
const ROW = 'flex items-center gap-2.5 rounded-[10px] border border-border bg-surface-2 px-3 py-2 text-sm [&>svg]:size-4 [&>svg]:text-[var(--primary)]';
const show = (lp: number, n: number): React.CSSProperties => {
  const k = clamp(lp * 7 - n);
  return { opacity: k, transform: `translateY(${(1 - k) * 10}px)` };
};

/** The four screens of the how-it-works device, each driven by its own scroll progress. */
export function HowScreen({ index, lp }: HowScreenProps) {
  if (index === 0) {
    const rows: [React.ReactNode, string, string][] = [
      [<Smartphone key="a" />, 'iOS and Android apps', 'Deliverable'],
      [<CreditCard key="b" />, 'Checkout and payments', 'Deliverable'],
      [<Flag key="c" />, '5 milestones over 10 weeks', 'Apr 1 – Jun 8'],
      [<Wallet key="d" />, 'Fixed budget', money(SAMPLE.budget * clamp(lp * 2.2 - 1))],
    ];
    return (
      <>
        <h4 className="flex items-center justify-between gap-2.5 font-mono text-[17px] font-semibold">{SAMPLE.project}<StatusPill tone="pending">Draft</StatusPill></h4>
        {rows.map(([icon, label, meta], n) => (
          <div key={label} className={ROW} style={show(lp, n)}>{icon}{label}<b className="ml-auto whitespace-nowrap font-mono text-[13px] font-medium">{meta}</b></div>
        ))}
        <span className={cn('inline-flex h-10 items-center gap-2 justify-self-start rounded-[10px] bg-lime px-4 font-mono text-[13px] font-semibold text-on-lime transition-all duration-300', lp > 0.75 && 'scale-[1.03] shadow-[0_0_0_6px_color-mix(in_oklab,var(--brand-lime)_25%,transparent)]')}>
          <Send className="size-4" />Send to client
        </span>
      </>
    );
  }
  if (index === 1) {
    const accepted = lp > 0.45;
    return (
      <>
        <div className="grid gap-1.5 rounded-xl border border-border bg-surface-2 p-3.5">
          <small className="text-muted-foreground">Invitation · from your project manager</small>
          <b className="font-mono">Review the {SAMPLE.project} proposal</b>
          <small className="text-muted-foreground">14 deliverables · 5 milestones · $24,000 · 10 weeks</small>
        </div>
        <div className="flex flex-wrap gap-2 font-mono text-xs font-semibold">
          <span className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-lime px-3 text-on-lime"><Check className="size-3.5" />Accept</span>
          <span className="inline-flex h-8 items-center rounded-lg border border-border px-3">Request revision</span>
          <span className="inline-flex h-8 items-center rounded-lg border border-border px-3">Reject</span>
        </div>
        <motion.div animate={{ opacity: accepted ? 1 : 0, y: accepted ? 0 : 8 }} className="flex items-center gap-2.5 rounded-[10px] bg-lime/15 px-3 py-2.5 text-sm">
          <FolderKanban className="size-4" />Project workspace created for both of you
        </motion.div>
        <motion.span
          animate={{ opacity: accepted ? 1 : 0, scale: accepted ? 1 : 1.8 }}
          transition={{ type: 'spring', stiffness: 380, damping: 16 }}
          className="absolute right-[8%] top-[42%] -rotate-[10deg] rounded-[10px] border-[3px] border-success px-4 py-1.5 font-mono text-[clamp(22px,3vw,34px)] font-bold text-success"
        >
          ACCEPTED
        </motion.span>
      </>
    );
  }
  if (index === 2) {
    const ms: [string, number, string][] = [['Discovery & wireframes', 100, 'Apr 12'], ['Design system', 100, 'Apr 30'], ['Checkout & payments', 55, 'May 21'], ['QA and store release', 0, 'Jun 8']];
    return (
      <>
        <h4 className="flex items-center justify-between font-mono text-[17px] font-semibold">Milestones<span className="text-[13px] text-muted-foreground">{Math.round(62 * clamp(lp * 1.6))}%</span></h4>
        {ms.map(([label, w, date], n) => (
          <div key={label} className="grid grid-cols-[minmax(0,1fr)_70px] items-center gap-3 text-sm sm:grid-cols-[minmax(0,1fr)_110px_auto]">
            <span>{label}</span>
            <div className="h-1.5 overflow-hidden rounded-full bg-surface-2"><i className="block h-full bg-lime" style={{ width: `${clamp(lp * 1.6 - n * 0.18) * w}%` }} /></div>
            <small className="hidden whitespace-nowrap font-mono text-xs text-muted-foreground sm:block">{date}</small>
          </div>
        ))}
        <p className="max-w-[80%] rounded-[14px] rounded-bl-[4px] border border-border bg-surface-2 px-3 py-2 text-[13.5px]" style={show(lp * 0.72, 3)}>Can the receipt screen show the order number?</p>
        <p className="max-w-[80%] justify-self-end rounded-[14px] rounded-br-[4px] bg-lime px-3 py-2 text-[13.5px] text-on-lime" style={show(lp * 0.72, 4)}>Yes, logged as a ticket. Done by Friday.</p>
      </>
    );
  }
  const k = clamp(lp * 1.6);
  return (
    <>
      <h4 className="flex items-center justify-between font-mono text-[17px] font-semibold">AI insights<StatusPill tone="pending">Medium risk</StatusPill></h4>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5">
        <HealthRing value={78 * k} className="size-[110px]" />
        <div className="grid gap-3">
          <div><b className="font-mono text-[34px] tracking-[-0.04em]">{Math.round(78 * k)}</b> <span className="text-[13px] text-muted-foreground">health score</span></div>
          <div className="grid gap-1.5 text-[13px]">
            <div className="flex justify-between text-muted-foreground"><span>Delay probability</span><b className="font-mono font-medium text-foreground">{Math.round(34 * k)}%</b></div>
            <div className="h-1.5 overflow-hidden rounded-full bg-surface-2"><i className="block h-full bg-warning" style={{ width: `${34 * k}%` }} /></div>
          </div>
        </div>
      </div>
      <div className="grid gap-1.5 border-t border-dashed border-border pt-3 text-[13px] text-muted-foreground">
        {[['Revision requests (30d)', '3 ↑'], ['Scope growth vs baseline', '+18% ↑'], ['Suggested action', 'agree a revision limit']].map(([a, b]) => (
          <div key={a} className="flex justify-between gap-2"><span>{a}</span><b className="font-mono font-medium text-foreground">{b}</b></div>
        ))}
      </div>
    </>
  );
}
