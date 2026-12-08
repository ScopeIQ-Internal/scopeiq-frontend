import { cn } from '@/lib/utils';

import { homeHelper } from '../../helpers/homeHelper';
import type { DriftEvent } from '../../types';

interface DriftEventCardProps {
  event: DriftEvent;
  active: boolean;
}

/** One moment on the scope-creep timeline; lights up once the scroll reaches it. */
export function DriftEventCard({ event, active }: DriftEventCardProps) {
  const Icon = event.icon;
  const tags = event.tags ?? [`+${event.days} days`, `+${homeHelper.money(event.budget)}`];
  return (
    <div
      className={cn(
        'grid w-[min(340px,78vw)] flex-none content-start gap-2.5 rounded-[18px] border border-border bg-card p-[22px] transition-all duration-500',
        active ? 'scale-100 opacity-100' : 'scale-[.94] opacity-35',
        active && event.tone === 'outcome' && 'border-destructive/60 shadow-[0_0_0_6px_color-mix(in_oklab,var(--destructive)_12%,transparent)]',
      )}
    >
      <span className="grid size-10 place-items-center rounded-[11px] border border-border bg-surface-2"><Icon className="size-[18px]" /></span>
      <span className="font-mono text-xs font-semibold text-muted-foreground">{event.week}</span>
      <span className={cn('font-mono text-[19px] font-semibold leading-snug tracking-[-0.03em]', event.tone === 'outcome' && 'text-destructive')}>{event.title}</span>
      <span className="text-sm text-muted-foreground">{event.source}</span>
      <span className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} className={cn('rounded-md px-2 py-0.5 font-mono text-xs font-medium', event.tone === 'baseline' ? 'bg-success/15 text-success' : 'bg-warning/15 text-warning')}>{t}</span>
        ))}
      </span>
    </div>
  );
}
