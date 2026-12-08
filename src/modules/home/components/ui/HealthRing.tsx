'use client';

import { motion } from 'framer-motion';

import { cn } from '@/lib/utils';

interface HealthRingProps {
  /** 0..100 */
  value: number;
  className?: string;
  strokeWidth?: number;
  /** Track colour class, e.g. "stroke-surface-2". */
  trackClassName?: string;
}

const C = 2 * Math.PI * 42;

/** Circular lime gauge that animates to `value`. Size it with className (e.g. "size-20"). */
export function HealthRing({ value, className, strokeWidth = 8, trackClassName = 'stroke-surface-2' }: HealthRingProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn('-rotate-90 shrink-0', className)} aria-hidden="true">
      <circle cx="50" cy="50" r="42" fill="none" strokeWidth={strokeWidth} className={trackClassName} />
      <motion.circle
        cx="50" cy="50" r="42" fill="none" strokeWidth={strokeWidth} strokeLinecap="round"
        className="stroke-lime"
        strokeDasharray={C}
        initial={false}
        animate={{ strokeDashoffset: C - (C * value) / 100 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
