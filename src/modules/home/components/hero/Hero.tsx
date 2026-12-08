'use client';

import { motion, useTransform } from 'framer-motion';

import { usePinnedProgress } from '@/hooks/use-pinned-progress';
import { cn } from '@/lib/utils';

import { HERO } from '../../constants';
import { homeHelper } from '../../helpers/homeHelper';
import { HeroBackdrop } from './HeroBackdrop';
import { HeroCopy } from './HeroCopy';
import { LiveStack } from './LiveStack';
import { WorkspaceWindow } from './WorkspaceWindow';

/**
 * Pinned hero. First screen: headline beside a self-playing product moment.
 * Scrolling fades it out, raises the full workspace flat from a 3D tilt,
 * then plays one change request from ask to approval.
 */
export function Hero() {
  const { ref, progress, value } = usePinnedProgress<HTMLElement>();
  const rise = useTransform(progress, [0, 0.38], [0, 1], { clamp: true });
  const firstOpacity = useTransform(rise, [0, 0.7], [1, 0]);
  const firstY = useTransform(rise, [0, 1], [0, -90]);
  const firstScale = useTransform(rise, [0, 1], [1, 0.94]);
  const winY = useTransform(rise, [0, 1], ['100vh', '0vh']);
  const rotateX = useTransform(rise, [0, 1], [24, 0]);
  const scale = useTransform(rise, [0, 1], [0.9, 1]);
  const step = homeHelper.heroStep(value);

  return (
    <section ref={ref} id="top" className="relative h-[300vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <HeroBackdrop />
        <motion.div
          style={{ opacity: firstOpacity, y: firstY, scale: firstScale }}
          className={cn('relative z-10 mx-auto grid h-full max-w-7xl content-start items-center gap-10 px-4 pb-10 pt-[clamp(20px,5svh,48px)] sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:content-center lg:gap-8 lg:px-8 lg:pt-6', value > 0.2 && 'pointer-events-none')}
        >
          <HeroCopy />
          <LiveStack />
        </motion.div>

        <motion.div style={{ y: winY }} className="absolute inset-x-0 top-[84px] z-20 px-3 [perspective:1800px] sm:px-6">
          <motion.div style={{ rotateX, scale }} className="mx-auto max-w-[1160px] origin-top">
            <WorkspaceWindow step={step} />
          </motion.div>
          <div className="mx-auto mt-3.5 flex max-w-[1160px] items-center justify-between gap-3 font-mono text-xs text-muted-foreground sm:text-[13px]">
            <span>{HERO.captions[step]}</span>
            <span className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <i key={i} className={cn('h-1 w-[22px] rounded bg-border transition-all duration-300', i <= step && 'w-[34px] bg-[var(--primary)]')} />
              ))}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
