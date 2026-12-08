'use client';

import { useRef, type ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/** Card whose lime glow follows the pointer and whose icon badge lights up on hover. */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>): void => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={cn(
        'group/spot relative isolate h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors duration-300 hover:border-[color-mix(in_oklab,var(--primary)_55%,var(--border))]',
        'before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(380px_circle_at_var(--mx,50%)_var(--my,-50%),color-mix(in_oklab,var(--brand-lime)_13%,transparent),transparent_60%)] before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100',
        className,
      )}
    >
      {children}
    </div>
  );
}
