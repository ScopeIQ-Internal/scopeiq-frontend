import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface SpotlightIconProps {
  children: ReactNode;
  className?: string;
}

/** Icon square that turns lime when its SpotlightCard is hovered. */
export function SpotlightIcon({ children, className }: SpotlightIconProps) {
  return (
    <div className={cn('mb-4 grid size-11 place-items-center rounded-xl border border-border bg-surface-2 transition-colors duration-300 group-hover/spot:border-transparent group-hover/spot:bg-lime group-hover/spot:text-on-lime [&_svg]:size-[18px]', className)}>
      {children}
    </div>
  );
}
