'use client';

import { Sparkles } from 'lucide-react';

import { cn } from '@/lib/utils';

import { AnimatedNumber } from '../ui/AnimatedNumber';
import { HealthRing } from '../ui/HealthRing';

interface WorkspaceInsightsProps {
  step: number;
}

/** AI column of the workspace preview; reacts once the change is estimated (step 3+). */
export function WorkspaceInsights({ step }: WorkspaceInsightsProps) {
  const hit = step >= 3;
  const health = hit ? 78 : 86;
  const delay = hit ? 34 : 18;
  const factors: [string, string][] = [
    ['Scope growth vs baseline', hit ? '+18%' : '+4%'],
    ['Revision requests (30d)', step >= 1 ? '3' : '2'],
    ['Days since PM update', '1'],
  ];

  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] content-start gap-x-4 gap-y-3 border-t border-border bg-[linear-gradient(180deg,color-mix(in_oklab,var(--brand-lime)_6%,transparent),transparent_60%)] p-3.5 md:grid-cols-1 md:border-l md:border-t-0 md:p-5">
      <span className="col-span-2 hidden items-center gap-2 font-mono text-[13px] font-semibold md:col-span-1 md:flex">
        <Sparkles className="size-4 text-[var(--primary)]" />AI insights
      </span>
      <div className="row-span-2 flex items-center gap-4 md:row-span-1">
        <HealthRing value={health} className="size-16 md:size-[84px]" />
        <div className="hidden md:block">
          <AnimatedNumber value={health} className="block font-mono text-3xl font-medium leading-none tracking-[-0.04em]" />
          <small className="text-xs text-muted-foreground">Health score</small>
        </div>
      </div>
      <div className="grid gap-1.5 text-[13px]">
        <div className="flex justify-between text-muted-foreground">
          <span>Delay probability</span>
          <AnimatedNumber value={delay} format={(v) => `${Math.round(v)}%`} className="font-mono font-medium text-foreground" />
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
          <i className={cn('block h-full rounded-full transition-all duration-1000', hit ? 'bg-warning' : 'bg-foreground')} style={{ width: `${delay}%` }} />
        </div>
      </div>
      <div className="flex justify-between text-[13px] text-muted-foreground">
        <span>Risk level</span>
        <span className={cn('flex items-center gap-1.5 font-semibold transition-colors before:size-2 before:rounded-full before:bg-current', hit ? 'text-warning' : 'text-success')}>
          {hit ? 'Medium' : 'Low'}
        </span>
      </div>
      <div className="col-span-2 hidden gap-1.5 border-t border-dashed border-border pt-3 text-xs text-muted-foreground md:col-span-1 md:grid">
        {factors.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-2"><span>{k}</span><b className="whitespace-nowrap font-mono font-medium text-foreground">{v}</b></div>
        ))}
      </div>
    </div>
  );
}
