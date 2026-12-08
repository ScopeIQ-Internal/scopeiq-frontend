import { cn } from '@/lib/utils';

interface InitialsAvatarProps {
  initials: string;
  lead?: boolean;
  className?: string;
}

/** Monogram avatar: lime for the founder, neutral for the team. */
export function InitialsAvatar({ initials, lead, className }: InitialsAvatarProps) {
  return (
    <span
      className={cn(
        'grid shrink-0 place-items-center rounded-2xl font-mono font-bold tracking-[-0.04em]',
        lead ? 'bg-lime text-on-lime' : 'border border-border bg-surface-2 text-foreground',
        className,
      )}
    >
      {initials}
    </span>
  );
}
