import { LayoutGrid } from 'lucide-react';

import { Reveal } from '@/components/shared/Reveal';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { SpotlightCard } from '@/components/shared/SpotlightCard';
import { SpotlightIcon } from '@/components/shared/SpotlightIcon';
import { cn } from '@/lib/utils';

import { PRODUCT_MODULES } from '../../constants';
import { ModuleDemo } from './ModuleDemo';

/** The six product modules, each card with its own small live demo. */
export function ModulesBento() {
  return (
    <section id="product" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-[clamp(72px,10vw,136px)] sm:px-6 lg:px-8">
      <SectionHeading
        className="mb-[clamp(36px,5vw,64px)]"
        icon={LayoutGrid}
        eyebrow="The platform"
        title="Everything a client project needs, nothing it doesn't."
        lead="Six modules share one record of the project, so a decision in chat or a change request never gets lost."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCT_MODULES.map(({ icon: Icon, title, body, demo, wide }, i) => (
          <Reveal key={title} from="tilt" delay={(i % 3) * 0.08} className={cn(wide && 'sm:col-span-2')}>
            <SpotlightCard className="grid content-start p-[22px]">
              <SpotlightIcon><Icon /></SpotlightIcon>
              <h3 className="font-mono text-[17px] font-semibold tracking-[-0.02em]">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{body}</p>
              <ModuleDemo kind={demo} />
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
