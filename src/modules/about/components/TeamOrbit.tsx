'use client';

import Image from 'next/image';

import { motion, useReducedMotion } from 'framer-motion';

import { FOUNDER, TEAM } from '../constants';
import { InitialsAvatar } from './InitialsAvatar';

const PEOPLE = [{ ...FOUNDER, lead: true }, ...TEAM.map((m) => ({ ...m, lead: false }))];
const SPIN = 60;

/** The team as a slow orbit around the ScopeIQ mark; names stay upright while the ring turns. */
export function TeamOrbit() {
  const reduce = useReducedMotion();
  const spin = reduce ? undefined : { rotate: 360 };
  const counter = reduce ? undefined : { rotate: -360 };
  const loop = { duration: SPIN, repeat: Infinity, ease: 'linear' } as const;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-square w-full max-w-[440px]"
      aria-label="ScopeIQ team"
    >
      <div className="iq-aurora-a absolute inset-[10%] rounded-full" />
      <div className="absolute inset-[14%] rounded-full border border-dashed border-border" />
      <div className="absolute inset-[30%] rounded-full border border-border/60" />

      <div className="absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[28px] border border-border bg-card shadow-[0_20px_60px_-20px_color-mix(in_oklab,var(--brand-lime)_45%,transparent)]">
        <Image src="/logo.png" alt="ScopeIQ" width={56} height={56} />
      </div>

      <motion.div className="absolute inset-[14%]" animate={spin} transition={loop}>
        {PEOPLE.map((p, i) => {
          const angle = (i / PEOPLE.length) * 2 * Math.PI - Math.PI / 2;
          const left = 50 + 50 * Math.cos(angle);
          const top = 50 + 50 * Math.sin(angle);
          return (
            <div key={p.name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${left}%`, top: `${top}%` }}>
              <motion.div animate={counter} transition={loop} className="grid justify-items-center gap-1.5">
                <InitialsAvatar initials={p.initials} lead={p.lead} className={p.lead ? 'size-16 text-xl iq-ping' : 'size-12 text-sm'} />
                <span className="whitespace-nowrap rounded-full border border-border bg-card/90 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur">
                  {p.name.split(' ')[0]}
                </span>
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
