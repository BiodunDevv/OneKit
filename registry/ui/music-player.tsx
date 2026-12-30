'use client';

import { ListMusic, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { type ComponentProps, type CSSProperties, useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface MusicTrack {
  title: string;
  artist: string;
  src: string;
  artwork?: string;
}

export interface MusicPlayerProps extends Omit<ComponentProps<'section'>, 'children'> {
  tracks: readonly MusicTrack[];
  avatar?: string;
  startIndex?: number;
  autoPlay?: boolean;
  loop?: boolean;
  defaultCollapsed?: boolean;
  showProgress?: boolean;
  accentColor?: string;
  defaultQueueOpen?: boolean;
  onTrackChange?: (track: MusicTrack, index: number) => void;
}

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

const round =
  'grid shrink-0 place-items-center rounded-full transition-[scale,background-color] active:scale-95 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-40 motion-reduce:transition-none';

export function MusicPlayer({
  tracks,
  avatar,
  startIndex = 0,
  autoPlay = false,
  loop = true,
  defaultCollapsed = false,
  showProgress = true,
  accentColor,
  defaultQueueOpen = false,
  onTrackChange,
  className,
  style,
  ...props
}: MusicPlayerProps) {
  const audio = useRef<HTMLAudioElement>(null);
  const carryOn = useRef(autoPlay);
  const queueId = useId();
  const [index, setIndex] = useState(startIndex);
  const [playing, setPlaying] = useState(false);
  const [small, setSmall] = useState(defaultCollapsed);
  const [queue, setQueue] = useState(defaultQueueOpen);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const track = tracks[index] ?? tracks[0];
  const artwork = track?.artwork ?? avatar;

  // biome-ignore lint/correctness/useExhaustiveDependencies: A new track starts from the top.
  useEffect(() => {
    setTime(0);
    const player = audio.current;
    if (player && player.readyState > 0) setLength(player.duration || 0);
    if (carryOn.current) player?.play().catch(() => setPlaying(false));
  }, [track?.src, index]);

  if (!track) return null;

  const go = (to: number, play = playing) => {
    const next = (to + tracks.length) % tracks.length;
    const chosen = tracks[next];
    if (!chosen) return;
    carryOn.current = play;
    if (next === index) {
      if (audio.current) audio.current.currentTime = 0;
      if (play) audio.current?.play().catch(() => setPlaying(false));
      return;
    }
    setIndex(next);
    onTrackChange?.(chosen, next);
  };

  const toggle = () => {
    if (playing) audio.current?.pause();
    else audio.current?.play().catch(() => setPlaying(false));
  };

  return (
    <section
      aria-label="Music player"
      data-slot="music-player"
      className={cn(
        'w-full max-w-sm overflow-hidden rounded-3xl border bg-card text-card-foreground shadow-foreground/5 shadow-xl',
        className,
      )}
      style={{ '--tone': accentColor ?? 'var(--primary)', ...style } as CSSProperties}
      {...props}
    >
      {/* biome-ignore lint/a11y/useMediaCaption: Music has no words to caption. */}
      <audio
        ref={audio}
        src={track.src}
        preload="metadata"
        onLoadedMetadata={(event) => setLength(event.currentTarget.duration || 0)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          if (loop || index < tracks.length - 1) go(index + 1, true);
        }}
      />
      <div className="flex items-center gap-3 p-4 pb-3">
        <span className="relative size-16 shrink-0 overflow-hidden rounded-full border bg-muted">
          {artwork ? (
            <img
              src={artwork}
              alt=""
              className={cn(
                'size-full animate-spin object-cover [animation-duration:9s] motion-reduce:animate-none',
                !playing && '[animation-play-state:paused]',
              )}
            />
          ) : null}
          <span className="absolute inset-0 m-auto size-5 rounded-full border bg-card" />
        </span>
        <div className="min-w-0 flex-1">
          <p aria-live="polite" className="truncate font-semibold">
            {track.title}
          </p>
          <p className="truncate text-muted-foreground text-sm">{track.artist}</p>
        </div>
        <button
          type="button"
          aria-label="Queue"
          aria-expanded={queue}
          aria-controls={queueId}
          onClick={() => {
            setSmall(false);
            setQueue(!queue);
          }}
          className={cn(round, 'size-9 hover:bg-muted aria-expanded:bg-muted')}
        >
          <ListMusic aria-hidden="true" className="size-4" />
        </button>
      </div>
      {showProgress && !small ? (
        <div className="flex items-center gap-3 px-4 pb-3 text-muted-foreground text-xs tabular-nums">
          <span>{clock(time)}</span>
          <input
            type="range"
            aria-label="Position"
            aria-valuetext={`${clock(time)} of ${clock(length)}`}
            min={0}
            max={length || 1}
            step={0.1}
            value={Math.min(time, length || 1)}
            onChange={(event) => {
              const to = Number(event.currentTarget.value);
              if (audio.current) audio.current.currentTime = to;
              setTime(to);
            }}
            className="h-6 min-w-0 flex-1 cursor-pointer rounded accent-(--tone) focus-visible:outline-2 focus-visible:outline-ring"
          />
          <span>{clock(length)}</span>
        </div>
      ) : null}
      <div className="flex items-center justify-center gap-3 pb-4">
        <button
          type="button"
          aria-label="Previous track"
          onClick={() => go(index - 1)}
          className={cn(round, 'size-9 hover:bg-muted')}
        >
          <SkipBack aria-hidden="true" className="size-4 fill-current" />
        </button>
        <button
          type="button"
          aria-label={playing ? 'Pause' : 'Play'}
          onClick={toggle}
          className={cn(round, 'size-11 bg-primary text-primary-foreground')}
        >
          {playing ? (
            <Pause aria-hidden="true" className="size-4 fill-current" />
          ) : (
            <Play aria-hidden="true" className="size-4 translate-x-px fill-current" />
          )}
        </button>
        <button
          type="button"
          aria-label="Next track"
          onClick={() => go(index + 1)}
          className={cn(round, 'size-9 hover:bg-muted')}
        >
          <SkipForward aria-hidden="true" className="size-4 fill-current" />
        </button>
      </div>
      <div
        id={queueId}
        inert={!queue}
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none',
          queue ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <ol className="min-h-0 overflow-hidden">
          {tracks.map((one, at) => (
            <li key={`${one.title}-${one.artist}`} className="border-t">
              <button
                type="button"
                aria-current={at === index || undefined}
                onClick={() => go(at, true)}
                className="flex min-h-12 w-full items-center gap-3 px-4 text-left text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 aria-[current]:font-semibold"
              >
                <span className="w-4 text-muted-foreground tabular-nums">{at + 1}</span>
                <span className="min-w-0 flex-1 truncate">{one.title}</span>
                <span className="truncate font-normal text-muted-foreground">{one.artist}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default MusicPlayer;
