'use client';

import { useEffect, useRef } from 'react';

import { motion, useMotionValue, useMotionValueEvent } from 'framer-motion';
import { TriangleAlert } from 'lucide-react';

import { SectionHeading } from '@/components/shared/SectionHeading';
import { usePinnedProgress } from '@/hooks/use-pinned-progress';
import { cn } from '@/lib/utils';

import { DRIFT_EVENTS, SAMPLE } from '../../constants';
import { homeHelper } from '../../helpers/homeHelper';
import { DriftEventCard } from './DriftEventCard';

const { clamp } = homeHelper;
const threshold = (i: number): number => (i / (DRIFT_EVENTS.length - 1)) * 0.9 + 0.02;

/** Pinned scene: scrolling walks the project through ten weeks of unpriced changes. */
export function DriftTimeline() {
  const { ref, progress, value } = usePinnedProgress<HTMLElement>();
  const trackRef = useRef<HTMLDivElement>(null);
  const maxShift = useRef(0);
  const x = useMotionValue(0);

  const place = (p: number): void => { x.set(-clamp(p * 1.08 - 0.04) * maxShift.current); };
  useMotionValueEvent(progress, 'change', place);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = (): void => {
      maxShift.current = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
      x.set(-clamp(progress.get() * 1.08 - 0.04) * maxShift.current);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, [progress, x]);

  let days = 0;
  let budget = 0;
  let count = 0;
  DRIFT_EVENTS.forEach((e, i) => {
    const k = clamp((value - threshold(i)) / 0.06);
    days += e.days * k;
    budget += e.budget * k;
    if (e.days) count += k;
  });
  const bad = days >= 20;
  const meters: [string, string][] = [
    ['Launch date', homeHelper.launchDate(Math.round(days))],
    ['Real budget', homeHelper.money(SAMPLE.budget + budget)],
    ['Unlogged changes', String(Math.round(count))],
  ];

  return (
    <section ref={ref} id="problem" className="relative h-[340vh]">
      <div className="sticky top-0 grid h-svh grid-cols-[minmax(0,1fr)] content-center gap-[clamp(18px,3vh,32px)] overflow-hidden pb-6 pt-20">
        <div className="mx-auto grid w-full max-w-7xl items-end gap-6 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <SectionHeading still icon={TriangleAlert} eyebrow="The problem" title="Scope creep never arrives as one big request." />
          <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
            {meters.map(([label, val]) => (
              <div key={label} className="rounded-xl border border-border bg-card p-2.5 sm:px-3.5 sm:py-3">
                <small className="block text-xs text-muted-foreground">{label}</small>
                <b className={cn('whitespace-nowrap font-mono text-[clamp(17px,2.2vw,26px)] font-semibold tracking-[-0.04em] transition-colors', bad && 'text-destructive')}>{val}</b>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-4 h-2.5 overflow-hidden rounded-full border border-border bg-surface-2 sm:mx-6 lg:mx-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <motion.i style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-[linear-gradient(90deg,var(--brand-lime),var(--warning)_60%,var(--destructive))]" />
        </div>

        <motion.div ref={trackRef} style={{ x }} className="flex gap-[18px] px-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {DRIFT_EVENTS.map((e, i) => <DriftEventCard key={e.week} event={e} active={value >= threshold(i) - 0.02} />)}
        </motion.div>
      </div>
    </section>
  );
}
