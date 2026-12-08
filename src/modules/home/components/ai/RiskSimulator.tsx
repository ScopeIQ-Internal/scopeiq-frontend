'use client';

import { useState } from 'react';

import { ShieldCheck, SlidersHorizontal, TriangleAlert } from 'lucide-react';

import { cn } from '@/lib/utils';

import { AI_COPY } from '../../constants';
import { homeHelper } from '../../helpers/homeHelper';
import { SimSlider } from './SimSlider';

const LEVEL_TONE = { Low: 'text-success', Medium: 'text-warning', High: 'text-destructive' } as const;

/** Interactive what-if: three project signals drive an illustrative risk read-out. */
export function RiskSimulator() {
  const [scope, setScope] = useState(4);
  const [revisions, setRevisions] = useState(2);
  const [gap, setGap] = useState(1);
  const r = homeHelper.simulate(scope, revisions, gap);
  const tone = LEVEL_TONE[r.level];

  return (
    <div className="grid gap-5 rounded-[20px] border border-border bg-card p-[clamp(20px,3vw,32px)]">
      <span className="flex items-center gap-2 font-mono text-[13px] font-semibold"><SlidersHorizontal className="size-4 text-[var(--primary)]" />What-if simulator</span>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[['Delay probability', `${r.delay}%`, tone], ['Health score', String(r.health), ''], ['Risk level', r.level, tone]].map(([label, val, cls], i) => (
          <div key={label} className={cn('rounded-xl border border-border bg-surface-2 p-3.5', i === 2 && 'col-span-2 sm:col-span-1')}>
            <small className="block text-xs text-muted-foreground">{label}</small>
            <b className={cn('font-mono text-[clamp(22px,3vw,30px)] font-semibold tracking-[-0.04em] transition-colors', cls)}>{val}</b>
          </div>
        ))}
      </div>
      <SimSlider id="sim-scope" label="Extra scope approved" value={scope} max={25} unit onChange={setScope} />
      <SimSlider id="sim-rev" label="Revision requests, last 30 days" value={revisions} max={12} onChange={setRevisions} />
      <SimSlider id="sim-gap" label="Days since the PM's last update" value={gap} max={21} unit onChange={setGap} />
      <div className={cn('flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm transition-colors', r.level === 'Low' ? 'border-success/40' : r.level === 'Medium' ? 'border-warning/45' : 'border-destructive/45')}>
        {r.level === 'Low' ? <ShieldCheck className="mt-0.5 size-[18px] shrink-0 text-success" /> : <TriangleAlert className={cn('mt-0.5 size-[18px] shrink-0', tone)} />}
        <span>{r.level === 'Low' ? `On track. Biggest factor right now: ${r.factor}.` : `Suggested action: ${r.action}. Biggest factor: ${r.factor}.`}</span>
      </div>
      <p className="text-[13px] text-muted-foreground">{AI_COPY.simNote}</p>
    </div>
  );
}
