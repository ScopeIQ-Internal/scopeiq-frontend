import { ArrowRight, RotateCcw } from 'lucide-react';

import { LinkButton } from '@/components/shared/LinkButton';
import { buttonVariants } from '@/components/ui/button';
import { APP_SIGNIN_URL } from '@/lib/constants';
import { cn } from '@/lib/utils';

import { PLAYER_LABELS } from '../../constants';

interface PlayerEndScreenProps {
  onReplay: () => void;
}

/** Shown when the video finishes: replay, or head to the app to get started. */
export function PlayerEndScreen({ onReplay }: PlayerEndScreenProps): React.ReactElement {
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-6 bg-black/75 px-6 text-center backdrop-blur-sm animate-in fade-in-0">
      <h3 className="max-w-xl text-balance font-mono text-[clamp(22px,3.2vw,40px)] font-bold leading-[1.1] tracking-[-0.04em] text-white">
        {PLAYER_LABELS.endTitle}
      </h3>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <LinkButton href={APP_SIGNIN_URL} external className="neon-glow">
          {PLAYER_LABELS.endCta}
          <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
        </LinkButton>
        <button
          type="button"
          onClick={onReplay}
          className={cn(
            buttonVariants({ variant: 'ghost', size: 'lg' }),
            'h-11 cursor-pointer rounded-[10px] border border-white/20 px-5 font-mono text-sm font-semibold text-white hover:bg-white/10 hover:text-white dark:hover:bg-white/10',
          )}
        >
          <RotateCcw />
          {PLAYER_LABELS.replay}
        </button>
      </div>
    </div>
  );
}
