'use client';

import { useRef } from 'react';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import { LinkButton } from '@/components/shared/LinkButton';
import { APP_SIGNIN_URL } from '@/lib/constants';

import { CTA } from '../constants';

/** Lime closing panel that grows to full size as it scrolls in. */
export function FinalCta() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const inset = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const clipPath = useTransform(inset, (v) => `inset(${v}% ${v * 0.7}% round 32px)`);
  const titleY = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section className="px-3 pt-[clamp(72px,10vw,136px)] sm:px-6">
      <motion.div
        ref={ref}
        style={{ clipPath }}
        className="relative mx-auto grid max-w-7xl items-end gap-7 overflow-hidden rounded-[32px] bg-lime px-[clamp(24px,6vw,80px)] py-[clamp(40px,7vw,96px)] text-on-lime md:grid-cols-[minmax(0,1.4fr)_auto]"
      >
        <motion.span style={{ rotate: ringRotate }} className="pointer-events-none absolute -right-20 -top-20 size-[360px] rounded-full border-[60px] border-on-lime/5" />
        <motion.div style={{ y: titleY }}>
          <h2 className="text-balance font-mono text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.04em]">{CTA.title}</h2>
          <p className="mt-3.5 max-w-[52ch] text-[17px] text-on-lime/70">{CTA.body}</p>
        </motion.div>
        <div className="relative flex flex-wrap gap-2.5">
          <LinkButton href={APP_SIGNIN_URL} external variant="dark">{CTA.primary}<ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" /></LinkButton>
          <LinkButton href="/about" variant="line">{CTA.secondary}</LinkButton>
        </div>
      </motion.div>
    </section>
  );
}
