import type { ReactNode } from 'react';

import type { LucideIcon } from 'lucide-react';

import { Reveal } from '@/components/shared/Reveal';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  icon: LucideIcon;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
  /** Skip the scroll reveal (e.g. inside a pinned scene that animates itself). */
  still?: boolean;
}

/** Eyebrow label + mono headline + optional lead paragraph used by every marketing section. */
export function SectionHeading({ icon: Icon, eyebrow, title, lead, className, still }: SectionHeadingProps) {
  const body = (
    <div className={cn('grid max-w-3xl gap-4', className)}>
      <span className="flex items-center gap-2.5 font-mono text-sm font-semibold text-[var(--primary)]">
        <Icon className="size-[18px]" />
        {eyebrow}
      </span>
      <h2 className="text-balance font-mono text-[clamp(28px,3.6vw,46px)] font-bold leading-[1.08] tracking-[-0.04em]">{title}</h2>
      {lead && <p className="max-w-[60ch] text-[clamp(16px,1.5vw,18px)] leading-relaxed text-muted-foreground">{lead}</p>}
    </div>
  );
  return still ? body : <Reveal>{body}</Reveal>;
}
