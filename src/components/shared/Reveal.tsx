'use client';

import type { ReactNode } from 'react';

import { motion } from 'framer-motion';

type RevealFrom = 'up' | 'left' | 'right' | 'tilt';

interface RevealProps {
  children: ReactNode;
  from?: RevealFrom;
  delay?: number;
  className?: string;
}

const OFFSETS: Record<RevealFrom, { x?: number; y?: number; rotateX?: number }> = {
  up: { y: 40 },
  left: { x: -56 },
  right: { x: 56 },
  tilt: { y: 64, rotateX: 14 },
};

/** Fades and slides its children in the first time they scroll into view. */
export function Reveal({ children, from = 'up', delay = 0, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      style={from === 'tilt' ? { transformPerspective: 1000 } : undefined}
      initial={{ opacity: 0, ...OFFSETS[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
