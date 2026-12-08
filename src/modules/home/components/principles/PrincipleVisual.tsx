'use client';

import { motion } from 'framer-motion';

import type { Principle } from '../../types';

interface PrincipleVisualProps {
  kind: Principle['visual'];
}

const ROWS: Record<'baseline' | 'changes', [string, string][]> = {
  baseline: [['Baseline locked', 'proposal v2'], ['Budget', '$24,000'], ['Milestones', '5']],
  changes: [['Apple Pay at checkout', '+6d · +$3.4k'], ['Dark mode settings', '+2d · +$900'], ['Remove social login', 'withdrawn'], ['Scope growth', '+18%']],
};

const EASE = [0.22, 1, 0.36, 1] as const;

/** Small live diagram under each principle; plays when scrolled into view. */
export function PrincipleVisual({ kind }: PrincipleVisualProps) {
  const inView = { once: true, margin: '0px 0px -15% 0px' } as const;
  return (
    <div className="mt-5 grid min-h-[132px] content-start gap-2.5 rounded-xl border border-border bg-surface-2 p-3.5 text-[13px]">
      {kind === 'gauge' ? (
        <>
          <svg viewBox="0 0 124 66" className="mx-auto h-[66px] w-[124px]" aria-hidden="true">
            <path d="M14 62a48 48 0 0 1 96 0" fill="none" strokeWidth="10" strokeLinecap="round" className="stroke-border" />
            <path d="M14 62a48 48 0 0 1 32-45" fill="none" strokeWidth="10" strokeLinecap="round" className="stroke-success" />
            <path d="M50 15a48 48 0 0 1 36 6" fill="none" strokeWidth="10" className="stroke-warning" />
            <motion.g style={{ originX: '62px', originY: '62px' }} initial={{ rotate: -90 }} whileInView={{ rotate: -29 }} viewport={inView} transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}>
              <path d="M62 62 62 22" strokeWidth="3" strokeLinecap="round" className="stroke-foreground" />
              <circle cx="62" cy="62" r="5" className="fill-foreground" />
            </motion.g>
          </svg>
          {[['Delay probability', '34%'], ['Top factor', 'revisions']].map(([k, v], i) => (
            <motion.div key={k} className="flex justify-between" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={inView} transition={{ delay: 0.8 + i * 0.15 }}>
              <span>{k}</span><span className="font-mono">{v}</span>
            </motion.div>
          ))}
        </>
      ) : (
        ROWS[kind].map(([k, v], i) => (
          <div key={k} className="grid gap-2">
            <motion.div className="flex justify-between gap-2" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={inView} transition={{ delay: 0.25 + i * 0.15, ease: EASE }}>
              <span className={i === 0 && kind === 'baseline' ? 'font-semibold text-[var(--primary)]' : undefined}>{k}</span>
              <span className="whitespace-nowrap font-mono">{v}</span>
            </motion.div>
            {i === 0 && kind === 'baseline' && (
              <div className="h-2 overflow-hidden rounded-full bg-border">
                <motion.i className="block h-full origin-left bg-lime" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={inView} transition={{ duration: 1.2, delay: 0.4, ease: EASE }} />
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
