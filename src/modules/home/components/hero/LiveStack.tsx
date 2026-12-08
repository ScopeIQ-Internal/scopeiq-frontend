'use client';

import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { BellRing } from 'lucide-react';

import { cn } from '@/lib/utils';

import { homeHelper } from '../../helpers/homeHelper';
import { LiveRequestCard } from './LiveRequestCard';
import { LiveSideCards } from './LiveSideCards';
import { ParallaxLayer } from './ParallaxLayer';
import { useHeroLoop } from './useHeroLoop';

/** The hero's live product moment: a baseline, a change request being priced and the AI read-out reacting. */
export function LiveStack() {
  const loop = useHeroLoop();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 120, damping: 20 });
  const py = useSpring(rawY, { stiffness: 120, damping: 20 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>): void => {
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set(((e.clientX - r.left) / r.width - 0.5) * 18);
    rawY.set(((e.clientY - r.top) / r.height - 0.5) * 14);
  };
  const onLeave = (): void => { rawX.set(0); rawY.set(0); };

  const side = { budget: loop.budget, days: loop.days, items: loop.items, health: loop.health, delay: loop.delay };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto grid w-full max-w-[520px] gap-3 lg:block lg:h-[470px]"
    >
      <svg className="pointer-events-none absolute inset-0 hidden size-full lg:block" viewBox="0 0 520 470" preserveAspectRatio="none" aria-hidden="true">
        <path d="M120 128 C 120 170, 200 160, 230 150" className="iq-dash-flow fill-none stroke-[var(--primary)]" strokeWidth="1.5" opacity=".55" />
        <path d="M400 360 C 440 380, 430 395, 420 405" className="iq-dash-flow fill-none stroke-[var(--primary)]" strokeWidth="1.5" opacity=".55" />
      </svg>

      <ParallaxLayer px={px} py={py} depth={0.5} bobDelay="0s" className="hidden lg:absolute lg:left-0 lg:top-0 lg:block lg:w-[60%] lg:-rotate-3">
        <LiveSideCards variant="baseline" {...side} />
      </ParallaxLayer>

      <ParallaxLayer px={px} py={py} depth={1} bobDelay="-2s" className="relative z-20 lg:absolute lg:inset-x-0 lg:left-[8%] lg:top-[118px]">
        <LiveRequestCard request={loop.request} phase={loop.phase} cycle={loop.cycle} />
      </ParallaxLayer>

      <ParallaxLayer px={px} py={py} depth={1.5} bobDelay="-4s" className="relative z-30 lg:absolute lg:bottom-0 lg:right-0 lg:w-[66%] lg:rotate-2">
        <LiveSideCards variant="insight" {...side} />
      </ParallaxLayer>

      <AnimatePresence>
        {loop.phase === 3 && (
          <motion.div
            key={loop.cycle}
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={cn('z-40 flex items-center gap-2.5 justify-self-center rounded-xl bg-foreground px-3.5 py-2.5 text-[13px] font-medium text-background shadow-lg', 'lg:absolute lg:right-0 lg:top-6')}
          >
            <BellRing className="size-4" /> Client notified · launch {homeHelper.launchDate(loop.days)}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
