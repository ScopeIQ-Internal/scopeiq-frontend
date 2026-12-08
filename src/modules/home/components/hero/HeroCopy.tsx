'use client';

import { motion } from 'framer-motion';
import { ArrowRight, LayoutDashboard } from 'lucide-react';

import { LinkButton } from '@/components/shared/LinkButton';
import { APP_SIGNIN_URL } from '@/lib/constants';

import { HERO } from '../../constants';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Badge, word-by-word headline with a lime marker, lead and CTAs. */
export function HeroCopy() {
  return (
    <div className="relative z-10 grid justify-items-center text-center lg:justify-items-start lg:text-left">
      <motion.span
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="mb-6 inline-flex h-[34px] items-center gap-2 rounded-full border border-[color-mix(in_oklab,var(--primary)_35%,var(--border))] bg-card/80 py-0 pl-1.5 pr-3.5 text-[13px] text-muted-foreground"
      >
        <b className="rounded-full bg-lime px-2 py-0.5 font-mono text-[11px] font-semibold text-on-lime">NEW</b>
        {HERO.badge}
      </motion.span>

      <h1 className="max-w-[15ch] text-balance font-sans text-[clamp(38px,5.6vw,74px)] font-bold leading-[1.04] tracking-[-0.035em]">
        {HERO.title.map((word, i) => {
          const marked = word.startsWith('*');
          return (
            <motion.span
              key={word}
              className="inline-block"
              initial={{ opacity: 0, y: '0.45em', rotate: 2, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, rotate: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: 0.12 + i * 0.07, ease: EASE }}
            >
              {marked ? <mark className="iq-mark">{word.slice(1)}</mark> : word}
              {i < HERO.title.length - 1 && ' '}
            </motion.span>
          );
        })}
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
        className="mt-6 max-w-[54ch] text-[clamp(16px,1.4vw,18px)] leading-relaxed text-muted-foreground"
      >
        {HERO.lead}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
        className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
      >
        <LinkButton href={APP_SIGNIN_URL} external>
          {HERO.primary} <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
        </LinkButton>
        <LinkButton href="/#product" variant="ghost"><LayoutDashboard />{HERO.secondary}</LinkButton>
      </motion.div>

      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="mt-7 hidden items-center gap-2 font-mono text-xs text-muted-foreground lg:flex"
      >
        <i className="iq-wheel relative h-7 w-[18px] rounded-[10px] border-[1.5px] border-current" />
        {HERO.hint}
      </motion.span>
    </div>
  );
}
