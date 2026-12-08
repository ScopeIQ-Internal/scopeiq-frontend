'use client';

import { useEffect, useState } from 'react';

import { PLAYER_IDLE_MS, PLAYER_SEEK_STEP } from '../../constants';

export interface VideoPlayer {
  playing: boolean;
  ended: boolean;
  current: number;
  duration: number;
  volume: number;
  muted: boolean;
  captions: boolean;
  caption: string;
  fullscreen: boolean;
  idle: boolean;
  toggle: () => void;
  seek: (seconds: number) => void;
  setVolume: (value: number) => void;
  toggleMute: () => void;
  toggleCaptions: () => void;
  toggleFullscreen: () => void;
  replay: () => void;
  wake: () => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => void;
  videoEvents: React.VideoHTMLAttributes<HTMLVideoElement>;
}

const INTERACTIVE = 'button, a, input, [role="slider"]';

/**
 * State and controls for the custom explainer video player.
 * The component owns the refs (the video element and the frame used for fullscreen).
 */
export function useVideoPlayer(
  videoRef: React.RefObject<HTMLVideoElement | null>,
  frameRef: React.RefObject<HTMLDivElement | null>,
): VideoPlayer {
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(1);
  const [muted, setMuted] = useState(false);
  const [captions, setCaptions] = useState(false);
  const [caption, setCaption] = useState('');
  const [fullscreen, setFullscreen] = useState(false);
  const [idle, setIdle] = useState(false);
  const [activity, setActivity] = useState(0);

  useEffect(() => {
    const onChange = (): void => setFullscreen(document.fullscreenElement === frameRef.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, [frameRef]);

  // Hide controls while playing and the pointer is still.
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIdle(true), PLAYER_IDLE_MS);
    return () => window.clearTimeout(timer);
  }, [playing, activity]);

  const wake = (): void => {
    setIdle(false);
    setActivity((n) => n + 1);
  };

  const toggle = (): void => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
    wake();
  };

  const seek = (seconds: number): void => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.min(Math.max(seconds, 0), video.duration || 0);
    setCurrent(video.currentTime);
    if (video.currentTime < video.duration) setEnded(false);
    wake();
  };

  const setVolume = (value: number): void => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = value;
    video.muted = value === 0;
    wake();
  };

  const toggleMute = (): void => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    if (!video.muted && video.volume === 0) video.volume = 1;
    wake();
  };

  const toggleCaptions = (): void => {
    setCaptions((on) => !on);
    wake();
  };

  const toggleFullscreen = (): void => {
    const frame = frameRef.current;
    if (!frame) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void frame.requestFullscreen();
    wake();
  };

  const replay = (): void => {
    seek(0);
    void videoRef.current?.play();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    const onControl = (event.target as HTMLElement).closest(INTERACTIVE) !== null;
    const video = videoRef.current;
    if (!video) return;
    switch (event.key.toLowerCase()) {
      case ' ':
      case 'k':
        if (onControl && event.key === ' ') return; // the focused button handles Space itself
        event.preventDefault();
        toggle();
        break;
      case 'arrowleft':
      case 'arrowright':
        if (onControl && (event.target as HTMLElement).closest('[role="slider"]')) return;
        event.preventDefault();
        seek(video.currentTime + (event.key === 'ArrowLeft' ? -PLAYER_SEEK_STEP : PLAYER_SEEK_STEP));
        break;
      case 'm':
        toggleMute();
        break;
      case 'f':
        toggleFullscreen();
        break;
      case 'c':
        toggleCaptions();
        break;
      default:
        wake();
    }
  };

  const videoEvents: React.VideoHTMLAttributes<HTMLVideoElement> = {
    onPlay: () => {
      setPlaying(true);
      setEnded(false);
    },
    onPause: () => {
      setPlaying(false);
      setIdle(false);
    },
    onEnded: () => {
      setPlaying(false);
      setEnded(true);
      setIdle(false);
    },
    onTimeUpdate: (e) => setCurrent(e.currentTarget.currentTime),
    onLoadedMetadata: (e) => {
      setDuration(e.currentTarget.duration);
      // Captions are drawn by the player itself, so the track stays hidden and we read its cues.
      const track = e.currentTarget.textTracks[0];
      if (!track) return;
      track.mode = 'hidden';
      track.oncuechange = () => {
        const cue = track.activeCues?.[0] as VTTCue | undefined;
        setCaption(cue?.text ?? '');
      };
    },
    onVolumeChange: (e) => {
      setVolumeState(e.currentTarget.volume);
      setMuted(e.currentTarget.muted);
    },
  };

  return {
    playing,
    ended,
    current,
    duration,
    volume,
    muted,
    captions,
    caption,
    fullscreen,
    idle,
    toggle,
    seek,
    setVolume,
    toggleMute,
    toggleCaptions,
    toggleFullscreen,
    replay,
    wake,
    onKeyDown,
    videoEvents,
  };
}
