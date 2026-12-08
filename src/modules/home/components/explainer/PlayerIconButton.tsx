import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PlayerIconButtonProps extends Omit<React.ComponentProps<typeof Button>, 'aria-label'> {
  label: string;
  active?: boolean;
}

/** Round icon button used on the dark video player chrome. */
export function PlayerIconButton({ label, active, className, ...props }: PlayerIconButtonProps): React.ReactElement {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label}
      aria-pressed={active}
      className={cn(
        'size-8 cursor-pointer rounded-full sm:size-10 text-white hover:bg-white/12 hover:text-white dark:hover:bg-white/12 [&_svg:not([class*=size-])]:size-4 sm:[&_svg:not([class*=size-])]:size-5',
        active && 'text-primary hover:text-primary',
        className,
      )}
      {...props}
    />
  );
}
