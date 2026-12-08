import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type StatusTone = 'neutral' | 'pending' | 'ok' | 'bad';

interface StatusPillProps {
  tone?: StatusTone;
  children: ReactNode;
  className?: string;
}

const TONES: Record<StatusTone, string> = {
  neutral: 'border-border text-muted-foreground',
  pending: 'border-warning/40 text-warning',
  ok: 'border-success/40 text-success',
  bad: 'border-destructive/40 text-destructive',
};

/** Small rounded status label ("Pending", "Approved", "Medium risk"). */
export function StatusPill({ tone = 'neutral', children, className }: StatusPillProps) {
  return (
    <span className={cn('inline-flex items-center whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[11px] font-semibold transition-colors duration-300', TONES[tone], className)}>
      {children}
    </span>
  );
}
