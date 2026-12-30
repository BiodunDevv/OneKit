'use client';

import { Pause, Play } from 'lucide-react';
import {
  type ComponentPropsWithRef,
  type CSSProperties,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { cn } from '@/lib/utils';

export interface VoiceTestimonial {
  id: string;
  name: string;
  detail?: string;
  avatar?: string;
  text: string;
  audio?: string;
  duration?: number;
  timings?: number[];
}

export interface VoiceTestimonialsProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  items: VoiceTestimonial[];
  bars?: number;
}

let speaking: HTMLAudioElement | null = null;
const shapes = new Map<string, Promise<number[]>>();

const clock = (seconds: number) => {
  const whole = Math.max(0, Math.round(seconds || 0));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
};

const flat = (count: number) =>
  Array.from({ length: count }, (_, at) => 0.3 + 0.25 * Math.abs(Math.sin(at * 1.7)));

function listen(source: string, count: number) {
  const key = `${count} ${source}`;
  const known = shapes.get(key);
  if (known) return known;
  const job = (async () => {
    const reply = await fetch(source);
    if (!reply.ok) throw new Error('No sound');
    const context = new OfflineAudioContext(1, 1, 22050);
    const data = (await context.decodeAudioData(await reply.arrayBuffer())).getChannelData(0);
    const size = Math.max(1, Math.floor(data.length / count));
    const levels = Array.from({ length: count }, (_, at) => {
      let sum = 0;
      for (let i = at * size; i < (at + 1) * size; i += 4) sum += (data[i] ?? 0) ** 2;
      return Math.sqrt((sum * 4) / size);
    });
    const top = Math.max(...levels) || 1;
    return levels.map((level) => 0.14 + 0.86 * (level / top) ** 0.8);
  })();
  shapes.set(key, job);
  job.catch(() => shapes.delete(key));
  return job;
}

function guess(words: string[], duration: number) {
  const weights = words.map((word) => word.length + 2 + (/[.!?]$/.test(word) ? 4 : 0));
  const total = weights.reduce((sum, weight) => sum + weight, 0) || 1;
  let at = 0;
  return weights.map((weight) => {
    const start = at;
    at += (weight / total) * duration * 0.95;
    return start;
  });
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

function Card({ item, bars }: { item: VoiceTestimonial; bars: number }) {
  const root = useRef<HTMLLIElement>(null);
  const sound = useRef<HTMLAudioElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const loop = useRef(0);
  const heard = useRef(-2);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [duration, setDuration] = useState(item.duration ?? 0);
  const [levels, setLevels] = useState(() => flat(bars));
  const words = useMemo(() => item.text.trim().split(/\s+/), [item.text]);
  const starts = useMemo(
    () => (item.timings?.length === words.length ? item.timings : guess(words, duration)),
    [item.timings, words, duration],
  );

  const paint = useCallback(() => {
    const audio = sound.current;
    const card = root.current;
    if (!audio || !card) return;
    const now = audio.currentTime;
    const begun = now > 0 || !audio.paused;
    card.style.setProperty('--played', String(duration ? Math.min(1, now / duration) : 0));
    if (range.current) {
      range.current.value = String(now);
      range.current.setAttribute('aria-valuetext', `${clock(now)} of ${clock(duration)}`);
    }
    const text = clock(begun ? now : duration);
    if (time.current && time.current.textContent !== text) time.current.textContent = text;
    let last = -2;
    if (begun) {
      last = -1;
      while (last + 1 < starts.length && (starts[last + 1] ?? 0) <= now + 0.02) last += 1;
    }
    if (last === heard.current) return;
    heard.current = last;
    card.querySelectorAll<HTMLElement>('[data-word]').forEach((word, at) => {
      word.dataset.word = last === -2 || at <= last ? 'said' : 'next';
    });
  }, [duration, starts]);

  useEffect(paint, [paint]);
  useEffect(() => {
    if (!playing) return;
    const run = () => {
      paint();
      loop.current = requestAnimationFrame(run);
    };
    loop.current = requestAnimationFrame(run);
    return () => cancelAnimationFrame(loop.current);
  }, [playing, paint]);
  useEffect(() => {
    const audio = sound.current;
    return () => {
      audio?.pause();
      if (speaking === audio) speaking = null;
    };
  }, []);
  useEffect(() => {
    if (!item.audio || !root.current || typeof IntersectionObserver === 'undefined') return;
    const source = item.audio;
    let gone = false;
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.at(-1)?.isIntersecting) return;
        near.disconnect();
        listen(source, bars).then(
          (next) => !gone && setLevels(next),
          () => {},
        );
      },
      { rootMargin: '200px' },
    );
    near.observe(root.current);
    return () => {
      gone = true;
      near.disconnect();
    };
  }, [item.audio, bars]);

  const toggle = () => {
    const audio = sound.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    if (speaking !== audio) speaking?.pause();
    speaking = audio;
    audio.play().catch((error: unknown) => {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setFailed(true);
    });
  };

  const wave = (tone: string) =>
    levels.map((level, at) => (
      <span
        // biome-ignore lint/suspicious/noArrayIndexKey: A fixed list; order never changes.
        key={at}
        className={cn(
          'w-0.5 rounded-full transition-[height] duration-500 ease-out motion-reduce:transition-none',
          tone,
        )}
        style={{ height: `${Math.round(level * 100)}%` }}
      />
    ));

  return (
    <li
      ref={root}
      data-slot="voice-testimonial"
      data-playing={playing || undefined}
      style={{ '--played': 0 } as CSSProperties}
      className="mb-4 break-inside-avoid rounded-2xl border bg-card p-4 text-card-foreground"
    >
      <figure>
        <figcaption className="flex items-center gap-3">
          {item.avatar ? (
            // biome-ignore lint/performance/noImgElement: The kit works without Next.js.
            <img src={item.avatar} alt="" className="size-10 rounded-full object-cover" />
          ) : (
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-muted font-semibold text-muted-foreground text-xs"
            >
              {initials(item.name)}
            </span>
          )}
          <span className="min-w-0">
            <span className="block truncate font-semibold text-sm">{item.name}</span>
            {item.detail ? (
              <span className="block truncate text-muted-foreground text-xs">{item.detail}</span>
            ) : null}
          </span>
        </figcaption>
        <blockquote className="mt-3 text-sm leading-relaxed">
          {words.map((word, at) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: Words never change place.
              key={at}
              data-word="said"
              className="transition-opacity duration-300 data-[word=next]:opacity-60 motion-reduce:transition-none"
            >
              {word}{' '}
            </span>
          ))}
        </blockquote>
        {item.audio ? (
          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={toggle}
              aria-label={`${playing ? 'Pause' : 'Play'} ${item.name}`}
              className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card active:scale-95 motion-reduce:transform-none"
            >
              {playing ? (
                <Pause aria-hidden="true" className="size-4 fill-current" />
              ) : (
                <Play aria-hidden="true" className="ml-0.5 size-4 fill-current" />
              )}
            </button>
            <div className="relative h-8 min-w-0 flex-1 rounded-md has-focus-visible:ring-2 has-focus-visible:ring-ring">
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-between"
              >
                {wave('bg-border')}
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-between"
                style={{ clipPath: 'inset(0 calc((1 - var(--played)) * 100%) 0 0)' }}
              >
                {wave('bg-foreground')}
              </span>
              <input
                ref={range}
                type="range"
                min={0}
                max={duration || 1}
                step={0.1}
                defaultValue={0}
                aria-label={`Position in ${item.name}`}
                onChange={(event) => {
                  if (sound.current) sound.current.currentTime = Number(event.target.value);
                  paint();
                }}
                className="absolute inset-0 m-0 size-full cursor-pointer opacity-0"
              />
            </div>
            <span
              ref={time}
              aria-hidden="true"
              className="w-8 text-right text-muted-foreground text-xs tabular-nums"
            >
              {clock(duration)}
            </span>
            {/* biome-ignore lint/a11y/useMediaCaption: The words are on the card. */}
            <audio
              ref={sound}
              src={item.audio}
              preload="metadata"
              onLoadedMetadata={({ currentTarget }) => {
                if (Number.isFinite(currentTarget.duration)) setDuration(currentTarget.duration);
              }}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => setFailed(true)}
              onEnded={({ currentTarget }) => {
                currentTarget.currentTime = 0;
                setPlaying(false);
                paint();
              }}
            />
          </div>
        ) : null}
        {failed ? (
          <p role="status" className="mt-2 text-muted-foreground text-xs">
            This recording did not load. The words are above.
          </p>
        ) : null}
      </figure>
    </li>
  );
}

export function VoiceTestimonials({
  items,
  bars = 36,
  className,
  ...props
}: VoiceTestimonialsProps) {
  return (
    <div
      data-slot="voice-testimonials"
      {...props}
      className={cn('@container w-full max-w-3xl', className)}
    >
      <ul className="@lg:columns-2 gap-4">
        {items.map((item) => (
          <Card key={item.id} item={item} bars={bars} />
        ))}
      </ul>
    </div>
  );
}
