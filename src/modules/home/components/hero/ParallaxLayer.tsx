'use client';

import type { ReactNode } from 'react';

import { motion, useTransform, type MotionValue } from 'framer-motion';

interface ParallaxLayerProps {
  children: ReactNode;
  px: MotionValue<number>;
  py: MotionValue<number>;
  depth: number;
  /** Negative delay so layers bob out of step, e.g. "-2s". */
  bobDelay: string;
  className?: string;
}

/** Floating card layer: follows the pointer by `depth` and bobs gently. */
export function ParallaxLayer({ children, px, py, depth, bobDelay, className }: ParallaxLayerProps) {
  const x = useTransform(px, (v) => v * depth);
  const y = useTransform(py, (v) => v * depth);
  return (
    <motion.div style={{ x, y }} className={className}>
      <div className="iq-bob" style={{ animationDelay: bobDelay }}>{children}</div>
    </motion.div>
  );
}
