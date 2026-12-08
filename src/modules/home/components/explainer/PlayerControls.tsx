import { Captions, Maximize, Minimize, Pause, Play, Volume2, VolumeX } from 'lucide-react';

import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

import { PLAYER_LABELS } from '../../constants';
import { homeHelper } from '../../helpers/homeHelper';
import type { VideoPlayer } from './useVideoPlayer';
import { PlayerIconButton } from './PlayerIconButton';

/** Restyles the shared Slider for the dark player: lime fill, soft track, glowing thumb. */
const SLIDER_SKIN =
  'cursor-pointer [&_[data-slot=slider-range]]:bg-primary [&_[data-slot=slider-thumb]]:size-3.5 [&_[data-slot=slider-thumb]]:border-primary [&_[data-slot=slider-thumb]]:bg-primary [&_[data-slot=slider-thumb]]:shadow-[0_0_12px_color-mix(in_oklab,var(--brand-lime)_18%,transparent)] [&_[data-slot=slider-track]]:bg-white/20';

const first = (value: number | readonly number[]): number => (typeof value === 'number' ? value : (value[0] ?? 0));

export function PlayerControls({ player }: { player: VideoPlayer }): React.ReactElement {
  const { playing, current, duration, muted, volume, captions, fullscreen } = player;
  const hidden = player.idle && playing;

  return (
    <div
      className={cn(
        'absolute inset-x-0 bottom-0 z-20 bg-linear-to-t from-black/85 via-black/45 to-transparent px-2 pt-10 pb-1.5 transition-opacity duration-300 sm:px-5 sm:pt-16 sm:pb-4',
        hidden && 'pointer-events-none opacity-0',
      )}
    >
      <Slider
        aria-label={PLAYER_LABELS.seek}
        value={current}
        min={0}
        max={duration || 1}
        step={0.1}
        onValueChange={(value) => player.seek(first(value))}
        className={cn(SLIDER_SKIN, 'mb-0.5 px-2 py-2 sm:mb-2 [&_[data-slot=slider-track]]:h-1.5 hover:[&_[data-slot=slider-track]]:h-2')}
      />
      <div className="flex items-center gap-0.5 sm:gap-2">
        <PlayerIconButton label={playing ? PLAYER_LABELS.pause : PLAYER_LABELS.play} onClick={player.toggle}>
          {playing ? <Pause className="fill-current" /> : <Play className="fill-current" />}
        </PlayerIconButton>

        <div className="group/volume flex items-center">
          <PlayerIconButton label={muted || volume === 0 ? PLAYER_LABELS.unmute : PLAYER_LABELS.mute} onClick={player.toggleMute}>
            {muted || volume === 0 ? <VolumeX /> : <Volume2 />}
          </PlayerIconButton>
          <Slider
            aria-label={PLAYER_LABELS.volume}
            value={muted ? 0 : volume}
            min={0}
            max={1}
            step={0.01}
            onValueChange={(value) => player.setVolume(first(value))}
            className={cn(
              SLIDER_SKIN,
              'hidden w-0 opacity-0 transition-all duration-300 sm:block group-hover/volume:w-24 group-hover/volume:opacity-100 group-focus-within/volume:w-24 group-focus-within/volume:opacity-100',
            )}
          />
        </div>

        <span className="ml-1 font-mono text-[11px] sm:ml-2 sm:text-sm text-white/80 tabular-nums">
          {homeHelper.formatTime(current)} <span className="text-white/40">/ {homeHelper.formatTime(duration)}</span>
        </span>

        <div className="ml-auto flex items-center gap-0.5 sm:gap-2">
          <PlayerIconButton
            label={captions ? PLAYER_LABELS.captionsOff : PLAYER_LABELS.captionsOn}
            onClick={player.toggleCaptions}
            active={captions}
          >
            <Captions />
          </PlayerIconButton>
          <PlayerIconButton label={fullscreen ? PLAYER_LABELS.exitFullscreen : PLAYER_LABELS.fullscreen} onClick={player.toggleFullscreen}>
            {fullscreen ? <Minimize /> : <Maximize />}
          </PlayerIconButton>
        </div>
      </div>
    </div>
  );
}
