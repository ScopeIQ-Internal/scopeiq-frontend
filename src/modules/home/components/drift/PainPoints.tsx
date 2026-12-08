'use client';

import { motion } from 'framer-motion';

import { Reveal } from '@/components/shared/Reveal';

import { PAIN_POINTS } from '../../constants';

/** The three costs of untracked scope, each underlined by a red line that draws in. */
export function PainPoints() {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-[clamp(72px,10vw,120px)] sm:px-6 md:grid-cols-3 lg:px-8">
      {PAIN_POINTS.map((p, i) => (
        <Reveal key={p.title} delay={i * 0.1}>
          <div className="relative border-t-2 border-border pt-[18px]">
            <motion.span
              className="absolute -top-0.5 left-0 h-0.5 bg-destructive"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            />
            <h3 className="mb-1.5 font-mono text-lg font-semibold tracking-[-0.02em]">{p.title}</h3>
            <p className="text-[15px] text-muted-foreground">{p.body}</p>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
