import { ArrowRight } from 'lucide-react';

import { LinkButton } from '@/components/shared/LinkButton';
import { Reveal } from '@/components/shared/Reveal';

import { ABOUT_CTA } from '../constants';

/** Closing lime panel inviting teams to get in touch. */
export function AboutCta() {
  return (
    <section className="px-3 sm:px-6">
      <Reveal from="tilt">
        <div className="relative mx-auto grid max-w-7xl items-end gap-7 overflow-hidden rounded-[32px] bg-lime px-[clamp(24px,6vw,80px)] py-[clamp(40px,6vw,80px)] text-on-lime md:grid-cols-[minmax(0,1.4fr)_auto]">
          <span className="pointer-events-none absolute -right-20 -top-20 size-[360px] rounded-full border-[60px] border-on-lime/5" />
          <div>
            <h2 className="text-balance font-mono text-[clamp(26px,3.2vw,40px)] font-bold leading-[1.1] tracking-[-0.04em]">{ABOUT_CTA.title}</h2>
            <p className="mt-3.5 max-w-[52ch] text-[17px] text-on-lime/70">{ABOUT_CTA.body}</p>
          </div>
          <div className="relative flex flex-wrap gap-2.5">
            <LinkButton href="/contact" variant="dark">{ABOUT_CTA.primary}<ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" /></LinkButton>
            <LinkButton href={ABOUT_CTA.linkedin} external variant="line">LinkedIn</LinkButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
