'use client';

import { Minus, Pause, Play, Plus, SkipBack, SkipForward } from 'lucide-react';
import type * as React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface MusicTrack {
  title: string;
  artist: string;
  src: string;
  artwork?: string;
}

export interface MusicPlayerProps {
  tracks: MusicTrack[];
  avatar?: string;
  startIndex?: number;
  autoPlay?: boolean;
  loop?: boolean;
  defaultCollapsed?: boolean;
  showProgress?: boolean;
  accentColor?: string;
  onTrackChange?: (track: MusicTrack, index: number) => void;
  className?: string;
}

const EQ_BARS = [0, 1, 2, 3];

const EQ_KEYFRAMES = '@keyframes ok-eq{0%,100%{transform:scaleY(0.28)}50%{transform:scaleY(1)}}';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function clampIndex(index: number, length: number): number {
  if (length === 0) return 0;
  return Math.min(Math.max(index, 0), length - 1);
}

export function MusicPlayer({
  tracks,
  avatar,
  startIndex = 0,
  autoPlay = false,
  loop = true,
  defaultCollapsed = false,
  showProgress = true,
  accentColor,
  onTrackChange,
  className,
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(() => clampIndex(startIndex, tracks.length));
  const [isPlaying, setIsPlaying] = useState(false);
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const shouldPlayRef = useRef(autoPlay);
  const onTrackChangeRef = useRef(onTrackChange);
  useEffect(() => {
    onTrackChangeRef.current = onTrackChange;
  }, [onTrackChange]);

  const track = tracks[index];

  // biome-ignore lint/correctness/useExhaustiveDependencies: Reload only when the track changes.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track) return;

    audio.src = track.src;
    audio.load();
    setCurrentTime(0);
    onTrackChangeRef.current?.(track, index);

    if (shouldPlayRef.current) {
      audio.play().catch(() => {});
    }
  }, [index, track?.src]);

  const play = useCallback(() => {
    shouldPlayRef.current = true;
    audioRef.current?.play().catch(() => {});
  }, []);

  const pause = useCallback(() => {
    shouldPlayRef.current = false;
    audioRef.current?.pause();
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) pause();
    else play();
  }, [isPlaying, play, pause]);

  const next = useCallback(() => {
    if (tracks.length === 0) return;
    shouldPlayRef.current = true;
    setIndex((i) => (i + 1) % tracks.length);
  }, [tracks.length]);

  const prev = useCallback(() => {
    if (tracks.length === 0) return;
    shouldPlayRef.current = true;
    setIndex((i) => (i - 1 + tracks.length) % tracks.length);
  }, [tracks.length]);

  const handleEnded = useCallback(() => {
    if (!loop && index === tracks.length - 1) {
      shouldPlayRef.current = false;
      setIsPlaying(false);
      return;
    }
    next();
  }, [loop, index, tracks.length, next]);

  const seek = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const audio = audioRef.current;
      if (!audio || !Number.isFinite(duration) || duration === 0) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const ratio = (event.clientX - rect.left) / rect.width;
      audio.currentTime = Math.min(Math.max(ratio, 0), 1) * duration;
    },
    [duration],
  );

  if (tracks.length === 0 || !track) return null;

  const accent = accentColor ?? 'currentColor';
  const artwork = avatar ?? track.artwork;
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className={cn(
        '@container relative select-none text-[color-mix(in_oklab,white_100%,transparent)] transition-[width] duration-700 ease-out',
        collapsed ? 'w-[188px]' : 'w-[420px] max-w-full',
        className,
      )}
    >
      <style>{EQ_KEYFRAMES}</style>

      <audio
        ref={audioRef}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={handleEnded}
      >
        <track kind="captions" />
      </audio>

      <button
        type="button"
        onClick={() => setCollapsed((c) => !c)}
        aria-label={collapsed ? 'Expand player' : 'Collapse player'}
        aria-expanded={!collapsed}
        className="absolute -right-3 -top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[color-mix(in_oklab,white_20%,transparent)] bg-[color-mix(in_oklab,white_15%,transparent)] backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
      >
        {collapsed ? <Plus className="h-4 w-4" /> : <Minus className="h-4 w-4" />}
      </button>

      {artwork ? (
        <img
          src={artwork}
          alt={`${track.title} artwork`}
          className="absolute -top-5 left-0 z-20 h-20 w-20 rounded-xl object-cover shadow-lg shadow-[color-mix(in_oklab,black_30%,transparent)] ring-1 ring-[color-mix(in_oklab,white_20%,transparent)]"
        />
      ) : null}

      <div className="relative flex h-[70px] items-center gap-3 overflow-hidden @max-[360px]:h-24 @max-[360px]:gap-2 @max-[360px]:pr-2 rounded-xl border border-[color-mix(in_oklab,white_15%,transparent)] bg-[color-mix(in_oklab,white_15%,transparent)] pl-24 pr-5 backdrop-blur-md">
        <div className="flex h-8 shrink-0 items-end gap-[3px]" aria-hidden="true">
          {EQ_BARS.map((bar) => (
            <span
              key={bar}
              className="block w-[3px] rounded-full"
              style={{
                height: '100%',
                background: accent,
                transformOrigin: 'bottom',
                animation: `ok-eq ${0.9 + bar * 0.18}s ease-in-out infinite`,
                animationPlayState: isPlaying ? 'running' : 'paused',
                transform: isPlaying ? undefined : 'scaleY(0.28)',
              }}
            />
          ))}
        </div>

        <div
          className={cn(
            'flex min-w-0 flex-1 items-center gap-3 transition-opacity duration-300 @max-[360px]:flex-col @max-[360px]:items-start @max-[360px]:gap-1',
            collapsed ? 'pointer-events-none opacity-0' : 'opacity-100',
          )}
          style={{ transitionDelay: collapsed ? '0s' : '0.35s' }}
        >
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold uppercase tracking-wide @max-[360px]:pr-6">
              {track.title}
            </div>
            <div className="truncate text-[0.65rem] uppercase tracking-[0.2em] text-[color-mix(in_oklab,white_50%,transparent)]">
              {track.artist}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous track"
              className="rounded-full p-1.5 opacity-80 transition hover:bg-[color-mix(in_oklab,white_10%,transparent)] hover:opacity-100"
            >
              <SkipBack className="h-4 w-4 fill-current" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="rounded-full p-1.5 opacity-90 transition hover:bg-[color-mix(in_oklab,white_10%,transparent)] hover:opacity-100"
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="h-5 w-5 fill-current" />
              )}
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next track"
              className="rounded-full p-1.5 opacity-80 transition hover:bg-[color-mix(in_oklab,white_10%,transparent)] hover:opacity-100"
            >
              <SkipForward className="h-4 w-4 fill-current" />
            </button>
          </div>
        </div>

        {showProgress && !collapsed ? (
          <div
            role="slider"
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration) || 0}
            aria-valuenow={Math.round(currentTime)}
            aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
            tabIndex={0}
            onClick={seek}
            onKeyDown={(e) => {
              const audio = audioRef.current;
              if (!audio || !duration) return;
              if (e.key === 'ArrowRight') audio.currentTime = Math.min(duration, currentTime + 5);
              if (e.key === 'ArrowLeft') audio.currentTime = Math.max(0, currentTime - 5);
            }}
            className="group absolute inset-x-0 bottom-0 flex h-3 cursor-pointer items-end"
          >
            <div className="relative h-[3px] w-full bg-[color-mix(in_oklab,white_15%,transparent)]">
              <div
                className="absolute inset-y-0 left-0 transition-[width] duration-100 ease-linear"
                style={{ width: `${progress}%`, background: accent }}
              />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default MusicPlayer;
