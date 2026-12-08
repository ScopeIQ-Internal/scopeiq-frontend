'use client';

import { useEffect, useState } from 'react';

import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from 'framer-motion';

interface AnimatedNumberProps {
  value: number;
  format?: (v: number) => string;
  duration?: number;
  className?: string;
}

const round = (v: number): string => String(Math.round(v));

/** Number that counts smoothly to each new value. */
export function AnimatedNumber({ value, format = round, duration = 0.8, className }: AnimatedNumberProps) {
  const mv = useMotionValue(value);
  const [text, setText] = useState(format(value));
  const reduce = useReducedMotion();

  useMotionValueEvent(mv, 'change', (v) => setText(format(v)));

  useEffect(() => {
    if (reduce) {
      mv.set(value);
      return;
    }
    const controls = animate(mv, value, { duration, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [value, duration, reduce, mv]);

  return <span className={className}>{text}</span>;
}
