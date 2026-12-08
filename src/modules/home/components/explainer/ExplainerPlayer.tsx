'use client';

import { Play, X } from 'lucide-react';

import { linkButtonClass } from '@/components/shared/LinkButton';
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

import { EXPLAINER_VIDEO, PLAYER_LABELS } from '../../constants';
import { PlayerIconButton } from './PlayerIconButton';
import { VideoPlayer } from './VideoPlayer';

/** "What is ScopeIQ?" button that opens the explainer video in a themed modal player. */
export function ExplainerPlayer(): React.ReactElement {
  return (
    <Dialog>
      <DialogTrigger className={linkButtonClass('ghost', 'pl-2')}>
        <span className="grid size-7 place-items-center rounded-full bg-lime text-on-lime transition-transform duration-300 group-hover:scale-110">
          <Play className="size-3! translate-x-px fill-current" />
        </span>
        {EXPLAINER_VIDEO.button}
        <span className="hidden font-normal text-muted-foreground min-[400px]:inline">{EXPLAINER_VIDEO.duration}</span>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-black/80 supports-backdrop-filter:backdrop-blur-md"
        className="dark w-[min(1200px,calc(100vw-2rem),calc((100dvh-4rem)*16/9))] max-w-none grid-cols-1 gap-0 overflow-hidden rounded-2xl bg-black p-0 shadow-[0_0_120px_color-mix(in_oklab,var(--brand-lime)_18%,transparent)] ring-1 ring-primary/30 sm:max-w-none sm:rounded-[24px]"
      >
        <DialogTitle className="sr-only">{EXPLAINER_VIDEO.title}</DialogTitle>
        <VideoPlayer />
        <DialogClose
          render={<PlayerIconButton label={PLAYER_LABELS.close} />}
          className="absolute top-3 right-3 z-40 bg-black/50 backdrop-blur hover:bg-black/70 sm:top-4 sm:right-4"
        >
          <X />
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
