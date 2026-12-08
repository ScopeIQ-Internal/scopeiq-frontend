'use client';

import { useRef, useState, type RefObject } from 'react';

import { useMotionValueEvent, useScroll, type MotionValue } from 'framer-motion';

interface PinnedProgress<T extends HTMLElement> {
  ref: RefObject<T | null>;
  /** 0 when the section's top reaches the viewport top, 1 when its bottom reaches the viewport bottom. */
  progress: MotionValue<number>;
  /** Same value as React state, for logic that picks steps or text. */
  value: number;
}

/** Scroll progress through a tall section whose child is `position: sticky` (a pinned scene). */
export function usePinnedProgress<T extends HTMLElement>(): PinnedProgress<T> {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [value, setValue] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', setValue);
  return { ref, progress: scrollYProgress, value };
}
