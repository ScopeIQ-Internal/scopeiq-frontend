'use client';

import { useRef } from 'react';

import { Play } from 'lucide-react';

import { cn } from '@/lib/utils';

import { EXPLAINER_VIDEO, PLAYER_LABELS } from '../../constants';
import { useVideoPlayer } from './useVideoPlayer';
import { PlayerControls } from './PlayerControls';
import { PlayerEndScreen } from './PlayerEndScreen';

/** ScopeIQ-styled video player: autoplays with sound, custom controls, drawn captions. */
export function VideoPlayer(): React.ReactElement {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const player = useVideoPlayer(videoRef, frameRef);
  const { playing, ended, captions, caption, idle } = player;

  return (
    <div
      ref={frameRef}
      onPointerMove={player.wake}
      onKeyDown={player.onKeyDown}
      className={cn('group/player relative aspect-video w-full min-w-0 overflow-hidden bg-black', idle && playing && 'cursor-none')}
    >
      <video
        ref={videoRef}
        className="size-full object-contain"
        poster={EXPLAINER_VIDEO.poster}
        preload="auto"
        autoPlay
        playsInline
        title={EXPLAINER_VIDEO.title}
        onClick={player.toggle}
        {...player.videoEvents}
      >
        <source src={EXPLAINER_VIDEO.src} type="video/mp4" />
        <track kind="captions" src={EXPLAINER_VIDEO.captions} srcLang="en" label="English" />
      </video>

      {captions && caption && (
        <p
          className={cn(
            'pointer-events-none absolute inset-x-0 z-10 mx-auto w-fit max-w-[86%] rounded-lg bg-black/75 px-2.5 py-1 text-center text-[11px] leading-snug sm:px-3 sm:py-1.5 font-medium text-white transition-[bottom] duration-300 sm:text-lg',
            idle && playing ? 'bottom-3 sm:bottom-5' : 'bottom-17 sm:bottom-28',
          )}
        >
          {caption}
        </p>
      )}

      {!playing && !ended && (
        <button
          type="button"
          onClick={player.toggle}
          aria-label={PLAYER_LABELS.play}
          className="absolute inset-0 z-10 grid cursor-pointer place-items-center"
        >
          <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground neon-glow transition-transform hover:scale-110 sm:size-20">
            <Play className="size-5 translate-x-0.5 fill-current sm:size-8" />
          </span>
        </button>
      )}

      {ended && <PlayerEndScreen onReplay={player.replay} />}
      <PlayerControls player={player} />
    </div>
  );
}
