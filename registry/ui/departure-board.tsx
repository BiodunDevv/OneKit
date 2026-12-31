'use client';

import { useReducedMotion } from 'motion/react';
import { type RefObject, useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { EASE_IN, EASE_OUT } from '@/registry/lib/ease';
import { useSound } from '@/registry/lib/sound';
import { tickSound } from '@/registry/lib/sounds/tick';

export const DEPARTURE_BOARD_CHARACTERS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.,-/!?&'+";

export type DepartureBoardAlign = 'left' | 'right' | 'center';

export interface DepartureBoardProps {
  value: string;
  length?: number;
  align?: DepartureBoardAlign;
  initialValue?: string;
  characters?: string;
  maxFlips?: number;
  flipDuration?: number;
  stagger?: number;
  delay?: number;
  sound?: boolean;
  onSettled?: () => void;
  className?: string;
  tileClassName?: string;
}

const SOUND_GAP_MS = 28;

function toEasing(curve: readonly number[]) {
  return `cubic-bezier(${curve.join(', ')})`;
}

const FALL_EASING = toEasing(EASE_IN);
const LAND_EASING = toEasing(EASE_OUT);
const SWING_EASING = 'cubic-bezier(0.3, 0.3, 0.8, 0.6)';

const SPIN_PACE = 0.7;
const LAND_STRETCH = 1.9;
const BOUNCE_DEG = 14;
const JITTER = 0.14;

function jitter(seed: number, step: number) {
  const noise = Math.sin(seed * 12.9898 + step * 78.233) * 43758.5453;
  return 1 + ((noise - Math.floor(noise)) * 2 - 1) * JITTER;
}

function layout(text: string, length: number, align: DepartureBoardAlign) {
  const upper = text.toUpperCase().slice(0, length);
  const space = length - upper.length;
  const before = align === 'right' ? space : align === 'center' ? Math.floor(space / 2) : 0;
  return ' '.repeat(before) + upper + ' '.repeat(space - before);
}

function nextCharacter(from: string, to: string, characters: string, maxFlips: number) {
  const size = characters.length;
  const target = characters.indexOf(to);
  if (target === -1) return to;
  const current = characters.indexOf(from);
  const distance = current === -1 ? size : (target - current + size) % size;
  if (distance > maxFlips) return characters[(target - maxFlips + 1 + size) % size];
  return characters[(current + 1) % size];
}

type TileOptions = {
  characters: string;
  maxFlips: number;
  flipDuration: number;
  startDelay: number;
  reduceMotion: boolean;
};

type TileProps = TileOptions & {
  seed: number;
  initial: string;
  target: string;
  className?: string;
  onFlip: () => void;
  onSettled: () => void;
};

function Half({
  side,
  flap,
  landing,
  shade,
  textRef,
  shadeRef,
  flapRef,
  initial,
}: {
  side: 'top' | 'bottom';
  flap?: boolean;
  landing?: boolean;
  shade?: boolean;
  textRef: RefObject<HTMLSpanElement | null>;
  shadeRef?: RefObject<HTMLSpanElement | null>;
  flapRef?: RefObject<HTMLSpanElement | null>;
  initial: string;
}) {
  const top = side === 'top';
  return (
    <span
      ref={flapRef}
      className={cn(
        'absolute inset-x-0 h-1/2 overflow-hidden bg-inherit [backface-visibility:hidden]',
        top ? 'top-0 origin-bottom rounded-t-[inherit]' : 'bottom-0 origin-top rounded-b-[inherit]',
        flap && 'invisible',
        landing && '[transform:rotateX(90deg)]',
      )}
    >
      <span
        ref={textRef}
        className={cn(
          'absolute inset-x-0 flex h-[200%] items-center justify-center',
          top ? 'top-0' : 'bottom-0',
        )}
      >
        {initial}
      </span>
      {shade ? (
        <span
          ref={shadeRef}
          className="absolute inset-0 bg-[color-mix(in_oklab,black_100%,transparent)] opacity-0"
        />
      ) : null}
    </span>
  );
}

function Tile({
  seed,
  initial,
  target,
  className,
  onFlip,
  onSettled,
  characters,
  maxFlips,
  flipDuration,
  startDelay,
  reduceMotion,
}: TileProps) {
  const staticTop = useRef<HTMLSpanElement>(null);
  const staticBottom = useRef<HTMLSpanElement>(null);
  const fallFlap = useRef<HTMLSpanElement>(null);
  const fallText = useRef<HTMLSpanElement>(null);
  const fallShade = useRef<HTMLSpanElement>(null);
  const landFlap = useRef<HTMLSpanElement>(null);
  const landText = useRef<HTMLSpanElement>(null);
  const landShade = useRef<HTMLSpanElement>(null);
  const topShade = useRef<HTMLSpanElement>(null);
  const bottomShade = useRef<HTMLSpanElement>(null);

  const shown = useRef(initial);
  const goal = useRef(target);
  const running = useRef(false);
  const options = useRef<TileOptions & { onFlip: () => void; onSettled: () => void }>({
    characters,
    maxFlips,
    flipDuration,
    startDelay,
    reduceMotion,
    onFlip,
    onSettled,
  });
  useLayoutEffect(() => {
    options.current = {
      characters,
      maxFlips,
      flipDuration,
      startDelay,
      reduceMotion,
      onFlip,
      onSettled,
    };
  });

  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stop.current?.(), []);

  useEffect(() => {
    goal.current = target;
    if (running.current) return;
    if (shown.current === target) {
      options.current.onSettled();
      return;
    }

    let cancelled = false;
    const animations: Animation[] = [];
    running.current = true;

    const setText = (ref: RefObject<HTMLSpanElement | null>, text: string) => {
      if (ref.current) ref.current.textContent = text;
    };
    const setFlaps = (visible: boolean) => {
      for (const flap of [fallFlap.current, landFlap.current]) {
        if (!flap) continue;
        flap.style.visibility = visible ? 'visible' : 'hidden';
        flap.style.willChange = visible ? 'transform' : '';
      }
    };
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = setTimeout(() => {
          timers.delete(id);
          resolve();
        }, ms);
        timers.add(id);
      });
    const play = (element: HTMLElement | null, keyframes: Keyframe[], duration: number) => {
      if (element && typeof element.animate === 'function') {
        animations.push(element.animate(keyframes, { duration, fill: 'forwards' }));
      }
      return sleep(duration);
    };
    const clear = () => {
      for (const animation of animations.splice(0)) animation.cancel();
    };

    const flipOnce = async (from: string, to: string, last: boolean, step: number) => {
      const { flipDuration: seconds, reduceMotion: still } = options.current;
      if (still) {
        setText(staticTop, to);
        setText(staticBottom, to);
        return;
      }
      const pace = seconds * 1000 * jitter(seed, step);
      const fall = last ? pace : pace * SPIN_PACE;
      const land = last ? pace * LAND_STRETCH : pace * SPIN_PACE;
      setText(staticTop, to);
      setText(staticBottom, from);
      setText(fallText, from);
      setText(landText, to);
      await Promise.all([
        play(
          fallFlap.current,
          [{ transform: 'rotateX(0deg)', easing: FALL_EASING }, { transform: 'rotateX(-90deg)' }],
          fall,
        ),
        last &&
          play(fallShade.current, [{ opacity: 0, easing: FALL_EASING }, { opacity: 0.4 }], fall),
        last &&
          play(topShade.current, [{ opacity: 0.3, easing: FALL_EASING }, { opacity: 0 }], fall),
        last &&
          play(bottomShade.current, [{ opacity: 0, easing: FALL_EASING }, { opacity: 0.25 }], fall),
      ]);
      if (cancelled) return;
      await Promise.all([
        play(
          landFlap.current,
          last
            ? [
                { transform: 'rotateX(90deg)', easing: SWING_EASING },
                { transform: 'rotateX(0deg)', offset: 0.55, easing: LAND_EASING },
                { transform: `rotateX(${BOUNCE_DEG}deg)`, offset: 0.75, easing: FALL_EASING },
                { transform: 'rotateX(0deg)' },
              ]
            : [
                { transform: 'rotateX(90deg)', easing: SWING_EASING },
                { transform: 'rotateX(0deg)' },
              ],
          land,
        ),
        last &&
          play(
            landShade.current,
            [
              { opacity: 0.4, easing: SWING_EASING },
              { opacity: 0, offset: 0.55 },
              { opacity: 0.08, offset: 0.75 },
              { opacity: 0 },
            ],
            land,
          ),
      ]);
      if (cancelled) return;
      setText(staticBottom, to);
      clear();
    };

    const run = async () => {
      const wait = options.current.reduceMotion ? 0 : options.current.startDelay * 1000;
      if (wait > 0) await sleep(wait);
      if (cancelled) return;
      if (!options.current.reduceMotion) setFlaps(true);
      let step = 0;
      while (!cancelled && shown.current !== goal.current) {
        const { characters: drum, maxFlips: most } = options.current;
        const next = options.current.reduceMotion
          ? goal.current
          : nextCharacter(shown.current, goal.current, drum, Math.max(1, most));
        await flipOnce(shown.current, next!, next === goal.current, step++);
        if (cancelled) return;
        shown.current = next!;
        options.current.onFlip();
      }
      setFlaps(false);
      running.current = false;
      stop.current = null;
      options.current.onSettled();
    };

    stop.current = () => {
      cancelled = true;
      running.current = false;
      for (const id of timers) clearTimeout(id);
      timers.clear();
      clear();
      setFlaps(false);
      setText(staticTop, shown.current);
      setText(staticBottom, shown.current);
    };
    void run();
  }, [target, seed]);

  return (
    <span
      data-slot="split-flap-tile"
      className={cn(
        'relative inline-block h-[1.4em] w-[1em] shrink-0 rounded-[0.14em] bg-muted text-foreground [contain:layout_style_size] [perspective:4em]',
        className,
      )}
    >
      <Half side="top" shade textRef={staticTop} shadeRef={topShade} initial={initial} />
      <Half side="bottom" shade textRef={staticBottom} shadeRef={bottomShade} initial={initial} />
      <Half
        side="top"
        flap
        shade
        flapRef={fallFlap}
        textRef={fallText}
        shadeRef={fallShade}
        initial={initial}
      />
      <Half
        side="bottom"
        flap
        landing
        shade
        flapRef={landFlap}
        textRef={landText}
        shadeRef={landShade}
        initial={initial}
      />
      <span className="pointer-events-none absolute inset-x-0 top-1/2 h-[0.04em] -translate-y-1/2 bg-background/70" />
    </span>
  );
}

export function DepartureBoard({
  value,
  length,
  align = 'left',
  initialValue,
  characters = DEPARTURE_BOARD_CHARACTERS,
  maxFlips = 10,
  flipDuration = 0.08,
  stagger = 0.03,
  delay = 0,
  sound = false,
  onSettled,
  className,
  tileClassName,
}: DepartureBoardProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const size = length ?? value.length;
  const text = layout(value, size, align);
  const start = layout(initialValue ?? value, size, align);

  const playTick = useSound(tickSound, { enabled: sound, volume: 0.5 });
  const lastTick = useRef(0);
  const onFlip = useCallback(() => {
    const now = performance.now();
    if (now - lastTick.current < SOUND_GAP_MS) return;
    lastTick.current = now;
    playTick();
  }, [playTick]);

  const settledRef = useRef(onSettled);
  useLayoutEffect(() => {
    settledRef.current = onSettled;
  });
  const pending = useRef(new Set<number>());
  const textRef = useRef(start);
  if (textRef.current !== text) {
    textRef.current = text;
    pending.current = new Set(Array.from({ length: size }, (_, index) => index));
  }
  const tileSettled = useCallback((index: number) => {
    const waiting = pending.current;
    if (!waiting.delete(index) || waiting.size > 0) return;
    settledRef.current?.();
  }, []);
  const settlers = useRef<Array<() => void>>([]);
  const settlerFor = (index: number) => {
    settlers.current[index] ??= () => tileSettled(index);
    return settlers.current[index];
  };

  return (
    <span
      data-slot="departure-board"
      className={cn('inline-flex gap-[0.1em] font-mono font-semibold leading-none', className)}
    >
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex gap-[inherit]">
        {Array.from(text, (character, index) => (
          <Tile
            // biome-ignore lint/suspicious/noArrayIndexKey: tiles are fixed slots
            key={index}
            seed={index}
            initial={start[index] ?? ' '}
            target={character}
            className={tileClassName}
            characters={characters}
            maxFlips={maxFlips}
            flipDuration={flipDuration}
            startDelay={delay + index * stagger}
            reduceMotion={reduceMotion}
            onFlip={onFlip}
            onSettled={settlerFor(index)}
          />
        ))}
      </span>
    </span>
  );
}
