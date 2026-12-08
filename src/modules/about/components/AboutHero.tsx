'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';

import { LinkButton } from '@/components/shared/LinkButton';

import { ABOUT_HERO } from '../constants';
import { TeamOrbit } from './TeamOrbit';

const EASE = [0.22, 1, 0.36, 1] as const;

/** About intro: who builds ScopeIQ, beside the animated team orbit. */
export function AboutHero() {
  const words = ABOUT_HERO.title.split(' ');
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="iq-floor absolute inset-x-[-50%] bottom-[-20%] h-[60%] opacity-70" />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-[clamp(56px,9vw,112px)] sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
        <div>
          <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} className="mb-5 flex items-center gap-2.5 font-mono text-sm font-semibold text-[var(--primary)]">
            <Users className="size-[18px]" />{ABOUT_HERO.eyebrow}
          </motion.span>
          <h1 className="text-balance font-mono text-[clamp(32px,4.6vw,56px)] font-bold leading-[1.06] tracking-[-0.05em]">
            {words.map((w, i) => (
              <motion.span key={`${w}-${i}`} className="inline-block" initial={{ opacity: 0, y: '0.4em', filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.9, delay: 0.1 + i * 0.05, ease: EASE }}>
                {w}{i < words.length - 1 && ' '}
              </motion.span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55, ease: EASE }} className="mt-6 max-w-[56ch] text-[clamp(16px,1.5vw,18px)] leading-relaxed text-muted-foreground">
            {ABOUT_HERO.lead}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7, ease: EASE }} className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/contact">{ABOUT_HERO.primary}<ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" /></LinkButton>
            <LinkButton href="/#product" variant="ghost">{ABOUT_HERO.secondary}</LinkButton>
          </motion.div>
        </div>
        <TeamOrbit />
      </div>
    </section>
  );
}
