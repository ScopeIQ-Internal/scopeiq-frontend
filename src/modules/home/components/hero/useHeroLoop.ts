'use client';

import { useEffect, useState } from 'react';

import { useReducedMotion } from 'framer-motion';

import { LIVE_REQUESTS, SAMPLE } from '../../constants';
import type { LiveRequest } from '../../types';

/** 0 arriving · 1 estimating · 2 impact shown · 3 approved */
export type LivePhase = 0 | 1 | 2 | 3;

interface HeroLoop {
  request: LiveRequest;
  phase: LivePhase;
  cycle: number;
  /** Baseline totals including every approved request so far. */
  budget: number;
  days: number;
  items: number;
  /** AI read-out including the request being estimated. */
  health: number;
  delay: number;
}

const DURATIONS: Record<LivePhase, number> = { 0: 1300, 1: 1500, 2: 2100, 3: 2600 };
const NEXT_PHASE: Record<LivePhase, LivePhase> = { 0: 1, 1: 2, 2: 3, 3: 0 };

/** Self-playing loop: change requests arrive, get priced, update the AI read-out and get approved. */
export function useHeroLoop(): HeroLoop {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<LivePhase>(reduce ? 3 : 0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => {
      if (phase < 3) {
        setPhase(NEXT_PHASE[phase]);
        return;
      }
      setPhase(0);
      setIndex((i) => (i + 1) % LIVE_REQUESTS.length);
      setCycle((c) => c + 1);
    }, DURATIONS[phase]);
    return () => clearTimeout(t);
  }, [phase, reduce]);

  const approved = LIVE_REQUESTS.slice(0, index + (phase === 3 ? 1 : 0));
  const estimated = LIVE_REQUESTS.slice(0, index + (phase >= 2 ? 1 : 0));
  const sum = (list: LiveRequest[], key: 'budget' | 'days' | 'health' | 'delay'): number => list.reduce((s, r) => s + r[key], 0);

  return {
    request: LIVE_REQUESTS[index],
    phase,
    cycle,
    budget: SAMPLE.budget + sum(approved, 'budget'),
    days: sum(approved, 'days'),
    items: SAMPLE.items + approved.length,
    health: SAMPLE.health + sum(estimated, 'health'),
    delay: SAMPLE.delay + sum(estimated, 'delay'),
  };
}
