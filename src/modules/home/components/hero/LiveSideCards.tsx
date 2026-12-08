'use client';

import { FileCheck2, Sparkles } from 'lucide-react';

import { cn } from '@/lib/utils';

import { SAMPLE } from '../../constants';
import { homeHelper } from '../../helpers/homeHelper';
import { AnimatedNumber } from '../ui/AnimatedNumber';
import { HealthRing } from '../ui/HealthRing';
import { StatusPill } from '../ui/StatusPill';

interface LiveSideCardsProps {
  variant: 'baseline' | 'insight';
  budget: number;
  days: number;
  items: number;
  health: number;
  delay: number;
  className?: string;
}

const CARD = 'rounded-2xl border border-border bg-card/90 p-4 shadow-[0_24px_50px_-28px_rgb(0_0_0/.55)] backdrop-blur-md';

/** The two supporting hero cards: the agreed baseline and the AI read-out. */
export function LiveSideCards({ variant, budget, days, items, health, delay, className }: LiveSideCardsProps) {
  if (variant === 'baseline') {
    return (
      <div className={cn(CARD, className)}>
        <p className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold"><FileCheck2 className="size-4 text-[var(--primary)]" />Baseline · {SAMPLE.project}</p>
        {[
          ['Budget', <AnimatedNumber key="b" value={budget} format={homeHelper.money} />],
          ['Launch', homeHelper.launchDate(days)],
          ['Scope items', <AnimatedNumber key="i" value={items} />],
        ].map(([label, val]) => (
          <div key={String(label)} className="flex items-center justify-between border-t border-border py-1.5 text-[13px] first-of-type:border-t-0">
            <span className="text-muted-foreground">{label}</span>
            <span className={cn('font-mono font-medium transition-colors', days > 0 && 'text-[var(--primary)]')}>{val}</span>
          </div>
        ))}
      </div>
    );
  }
  const level = homeHelper.riskLevel(delay);
  return (
    <div className={cn(CARD, 'flex items-center gap-4', className)}>
      <div className="relative">
        <HealthRing value={health} className="size-16" />
        <AnimatedNumber value={health} className="absolute inset-0 grid place-items-center font-mono text-lg font-semibold" />
      </div>
      <div className="grid gap-1.5 text-[13px]">
        <span className="flex items-center gap-1.5 font-mono text-xs font-semibold"><Sparkles className="size-3.5 text-[var(--primary)]" />AI insights</span>
        <span className="text-muted-foreground">Delay probability <AnimatedNumber value={delay} format={(v) => `${Math.round(v)}%`} className="font-mono font-medium text-foreground" /></span>
        <StatusPill tone={level === 'Low' ? 'ok' : level === 'Medium' ? 'pending' : 'bad'} className="justify-self-start">{level} risk</StatusPill>
      </div>
    </div>
  );
}
