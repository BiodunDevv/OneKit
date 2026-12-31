'use client';

import { Eye, EyeOff } from 'lucide-react';
import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TapRevealProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  children: React.ReactNode;
  label?: React.ReactNode;
  hideLabel?: string;
  cellSize?: number;
  duration?: number;
  shimmer?: boolean;
  revealed?: boolean;
  defaultRevealed?: boolean;
  onRevealedChange?: (revealed: boolean) => void;
  hideable?: boolean;
  contentClassName?: string;
}

type Point = { x: number; y: number };

interface Palette {
  base: string;
  shades: [string, string, string];
  twinkle: string;
  flash: string;
}

interface Field {
  reveal: (origin: Point | null) => void;
  seal: () => void;
}

const MAX_CELLS = 40_000;
const ORIGIN_TTL_MS = 250;

const FALLBACK: Palette = {
  base: 'color-mix(in oklab, white 100%, transparent)',
  shades: [
    'color-mix(in_oklab,_white_96%,_black)',
    'color-mix(in_oklab,_white_94%,_black)',
    'color-mix(in_oklab,_white_90%,_black)',
  ],
  twinkle: 'color-mix(in oklab, white 84%, black)',
  flash: 'color-mix(in oklab, white 10%, black)',
};

function hash(value: number) {
  let n = Math.imul(value ^ 0x9e3779b9, 0x85ebca6b);
  n ^= n >>> 13;
  n = Math.imul(n, 0xc2b2ae35);
  n ^= n >>> 16;
  return n >>> 0;
}

function hashString(value: string) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function readPalette(el: HTMLElement): Palette {
  const style = getComputedStyle(el);
  const read = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
  const background = style.backgroundColor;
  const opaque =
    background && background !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(background);
  return {
    base: opaque ? background : read('--tap-reveal-base', FALLBACK.base),
    shades: [
      read('--tap-reveal-1', FALLBACK.shades[0]),
      read('--tap-reveal-2', FALLBACK.shades[1]),
      read('--tap-reveal-3', FALLBACK.shades[2]),
    ],
    twinkle: read('--tap-reveal-twinkle', FALLBACK.twinkle),
    flash: read('--tap-reveal-flash', FALLBACK.flash),
  };
}

export function TapReveal({
  children,
  label = 'Tap to reveal',
  hideLabel = 'Hide again',
  cellSize = 8,
  duration = 650,
  shimmer = true,
  revealed,
  defaultRevealed = false,
  onRevealedChange,
  hideable = true,
  className,
  contentClassName,
  onClick,
  onKeyDown,
  'aria-label': ariaLabel,
  ...props
}: TapRevealProps) {
  const id = React.useId();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const fieldRef = React.useRef<Field | null>(null);
  const originRef = React.useRef<{ point: Point; at: number } | null>(null);
  const [internalRevealed, setInternalRevealed] = React.useState(defaultRevealed);
  const isRevealed = revealed ?? internalRevealed;
  const revealedRef = React.useRef(isRevealed);

  const setRevealed = (next: boolean) => {
    if (revealed === undefined) setInternalRevealed(next);
    onRevealedChange?.(next);
  };

  React.useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!root || !canvas || !ctx) return;

    const requestedCell = Math.max(2, Math.round(Number.isFinite(cellSize) ? cellSize : 8));
    const dissolveMs = Number.isFinite(duration) ? Math.max(0, duration) : 650;
    let cell = requestedCell;
    let gap = 1;
    const seed = hashString(id);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const darkScheme = window.matchMedia('(prefers-color-scheme: dark)');

    let state: 'sealed' | 'revealing' | 'open' = revealedRef.current ? 'open' : 'sealed';
    let palette = readPalette(root);
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let visible = true;
    let revealFrame = 0;
    let shimmerFrame = 0;
    let nextTwinkle = 0;
    const twinkles = new Map<number, number>();

    const shadeOf = (i: number) => {
      const h = hash(i + seed) % 10;
      return palette.shades[h < 6 ? 0 : h < 9 ? 1 : 2];
    };
    const paintCell = (i: number, color: string) => {
      const x = (i % cols) * cell;
      const y = Math.floor(i / cols) * cell;
      ctx.fillStyle = palette.base;
      ctx.fillRect(x, y, cell, cell);
      ctx.fillStyle = color;
      ctx.fillRect(x, y, cell - gap, cell - gap);
    };
    const clearCell = (i: number) => {
      ctx.clearRect((i % cols) * cell, Math.floor(i / cols) * cell, cell, cell);
    };
    const clearAll = () => ctx.clearRect(0, 0, width, height);
    const paintAll = () => {
      twinkles.clear();
      ctx.fillStyle = palette.base;
      ctx.fillRect(0, 0, width, height);
      for (let i = 0, n = cols * rows; i < n; i++) paintCell(i, shadeOf(i));
    };

    const shimmerTick = (now: number) => {
      shimmerFrame = 0;
      if (state !== 'sealed' || !visible || !shimmer || reduceMotion.matches) return;
      twinkles.forEach((until, i) => {
        if (now > until) {
          paintCell(i, shadeOf(i));
          twinkles.delete(i);
        }
      });
      if (now > nextTwinkle && cols * rows > 0) {
        for (let k = 0; k < 2; k++) {
          const i = Math.floor(Math.random() * cols * rows);
          paintCell(i, Math.random() < 0.5 ? palette.twinkle : palette.shades[2]);
          twinkles.set(i, now + 380 + Math.random() * 420);
        }
        nextTwinkle = now + 90 + Math.random() * 120;
      }
      shimmerFrame = requestAnimationFrame(shimmerTick);
    };
    const startShimmer = () => {
      if (!shimmerFrame) shimmerFrame = requestAnimationFrame(shimmerTick);
    };

    const resize = () => {
      const nextWidth = root.clientWidth;
      const nextHeight = root.clientHeight;
      if (nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = Math.max(requestedCell, Math.ceil(Math.sqrt((width * height) / MAX_CELLS)));
      while (Math.ceil(width / cell) * Math.ceil(height / cell) > MAX_CELLS) cell++;
      gap = cell >= 4 ? 1 : 0;
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);
      if (state === 'sealed') paintAll();
      else finish();
    };

    const finish = () => {
      cancelAnimationFrame(revealFrame);
      state = 'open';
      clearAll();
    };

    const reveal = (origin: Point | null) => {
      if (state !== 'sealed') return;
      state = 'revealing';
      twinkles.clear();
      if (reduceMotion.matches || dissolveMs <= 0) {
        finish();
        return;
      }

      const ox = origin?.x ?? width / 2;
      const oy = origin?.y ?? height / 2;
      const reach =
        Math.max(
          Math.hypot(ox, oy),
          Math.hypot(width - ox, oy),
          Math.hypot(ox, height - oy),
          Math.hypot(width - ox, height - oy),
        ) || 1;
      const flash = Math.min(70, dissolveMs * 0.12);
      const jitter = dissolveMs * 0.2;
      const spread = Math.max(0, dissolveMs - flash - jitter);
      const count = cols * rows;
      const start = new Float32Array(count);
      const order = new Uint32Array(count);
      for (let i = 0; i < count; i++) {
        const cx = (i % cols) * cell + cell / 2;
        const cy = Math.floor(i / cols) * cell + cell / 2;
        start[i] =
          (Math.hypot(cx - ox, cy - oy) / reach) * spread +
          ((hash(i ^ seed) % 1000) / 1000) * jitter;
        order[i] = i;
      }
      order.sort((a, b) => start[a]! - start[b]!);

      let lit = 0;
      let cleared = 0;
      let startedAt = -1;
      const frame = (now: number) => {
        if (startedAt < 0) startedAt = now;
        const elapsed = now - startedAt;
        while (lit < count && start[order[lit]!]! <= elapsed)
          paintCell(order[lit++]!, palette.flash);
        while (cleared < lit && start[order[cleared]!]! + flash <= elapsed)
          clearCell(order[cleared++]!);
        if (cleared < count) revealFrame = requestAnimationFrame(frame);
        else finish();
      };
      revealFrame = requestAnimationFrame(frame);
    };

    const repaint = (force = false) => {
      if (state !== 'sealed') return;
      const next = readPalette(root);
      if (!force && JSON.stringify(next) === JSON.stringify(palette)) return;
      palette = next;
      paintAll();
    };

    const seal = () => {
      if (state === 'sealed') return;
      cancelAnimationFrame(revealFrame);
      state = 'sealed';
      repaint(true);
      startShimmer();
    };

    resize();
    startShimmer();
    fieldRef.current = { reveal, seal };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(root);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry!.isIntersecting;
      if (visible) startShimmer();
    });
    visibilityObserver.observe(root);
    const onThemeChange = () => repaint();
    const themeObserver = new MutationObserver(onThemeChange);
    for (const target of [document.documentElement, document.body, root]) {
      themeObserver.observe(target, {
        attributes: true,
        attributeFilter: ['class', 'style', 'data-theme', 'data-preset', 'data-surface'],
      });
    }
    darkScheme.addEventListener('change', onThemeChange);
    const onMotionChange = () => {
      if (reduceMotion.matches && state === 'revealing') finish();
      startShimmer();
    };
    reduceMotion.addEventListener('change', onMotionChange);

    return () => {
      fieldRef.current = null;
      cancelAnimationFrame(revealFrame);
      cancelAnimationFrame(shimmerFrame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      themeObserver.disconnect();
      darkScheme.removeEventListener('change', onThemeChange);
      reduceMotion.removeEventListener('change', onMotionChange);
    };
  }, [id, cellSize, duration, shimmer]);

  React.useEffect(() => {
    revealedRef.current = isRevealed;
    const pending = originRef.current;
    originRef.current = null;
    const field = fieldRef.current;
    if (!field) return;
    if (isRevealed)
      field.reveal(
        pending && performance.now() - pending.at < ORIGIN_TTL_MS ? pending.point : null,
      );
    else field.seal();
  }, [isRevealed]);

  const revealFrom = (origin: Point | null) => {
    originRef.current = origin ? { point: origin, at: performance.now() } : null;
    setRevealed(true);
  };

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || isRevealed) return;
    if (event.detail === 0) return revealFrom(null);
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const scaleX = el.offsetWidth ? rect.width / el.offsetWidth : 1;
    const scaleY = el.offsetHeight ? rect.height / el.offsetHeight : 1;
    revealFrom({
      x: (event.clientX - rect.left) / scaleX - el.clientLeft,
      y: (event.clientY - rect.top) / scaleY - el.clientTop,
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || isRevealed || event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      revealFrom(null);
    }
  };

  const handleHide = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setRevealed(false);
    requestAnimationFrame(() => rootRef.current?.focus());
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: Pointer decoration only; nothing is lost without it.
    // biome-ignore lint/a11y/useAriaPropsSupportedByRole: The role changes with the state.
    <div
      {...props}
      ref={rootRef}
      role={isRevealed ? props.role : 'button'}
      tabIndex={isRevealed ? (props.tabIndex ?? -1) : 0}
      aria-label={
        isRevealed
          ? ariaLabel
          : (ariaLabel ?? (typeof label === 'string' ? label : 'Reveal hidden content'))
      }
      data-state={isRevealed ? 'revealed' : 'sealed'}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn(
        'group/tap-reveal relative isolate overflow-hidden rounded-xl border border-[color-mix(in_oklab,white_80%,black)] bg-[color-mix(in_oklab,white_100%,transparent)] text-[color-mix(in_oklab,white_5%,black)] transition-[border-color] duration-200 dark:border-[color-mix(in_oklab,white_20%,black)] dark:bg-[color-mix(in_oklab,white_5%,black)] dark:text-[color-mix(in_oklab,white_100%,transparent)]',
        '[--tap-reveal-1:color-mix(in_oklab,_white_96%,_black)] [--tap-reveal-2:color-mix(in_oklab,_white_94%,_black)] [--tap-reveal-3:color-mix(in_oklab,_white_90%,_black)] [--tap-reveal-twinkle:color-mix(in_oklab,_white_84%,_black)] [--tap-reveal-flash:color-mix(in_oklab,_white_10%,_black)]',
        'dark:[--tap-reveal-1:color-mix(in_oklab,_white_7%,_black)] dark:[--tap-reveal-2:color-mix(in_oklab,_white_10%,_black)] dark:[--tap-reveal-3:color-mix(in_oklab,_white_13%,_black)] dark:[--tap-reveal-twinkle:color-mix(in_oklab,_white_26%,_black)] dark:[--tap-reveal-flash:color-mix(in_oklab,_white_90%,_black)]',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color-mix(in_oklab,white_5%,black)] dark:focus-visible:outline-[color-mix(in_oklab,white_100%,transparent)]',
        !isRevealed &&
          'cursor-pointer hover:border-[color-mix(in_oklab,white_70%,black)] dark:hover:border-[color-mix(in_oklab,white_30%,black)]',
        className,
      )}
    >
      {hideable && (
        <button
          type="button"
          aria-label={hideLabel}
          tabIndex={isRevealed ? 0 : -1}
          onClick={handleHide}
          className={cn(
            'absolute right-2.5 top-2.5 z-[4] grid size-8 place-items-center rounded-md text-[color-mix(in_oklab,white_50%,black)] transition-[opacity,visibility,background-color,color] duration-200 hover:bg-[color-mix(in_oklab,white_90%,black)] hover:text-[color-mix(in_oklab,white_5%,black)] focus-visible:outline-2 focus-visible:outline-[color-mix(in_oklab,white_5%,black)] motion-reduce:transition-none dark:text-[color-mix(in_oklab,white_60%,black)] dark:hover:bg-[color-mix(in_oklab,white_10%,black)] dark:hover:text-[color-mix(in_oklab,white_100%,transparent)] dark:focus-visible:outline-[color-mix(in_oklab,white_100%,transparent)]',
            isRevealed
              ? 'visible opacity-100 [transition-delay:300ms,300ms,0ms,0ms]'
              : 'pointer-events-none invisible opacity-0',
          )}
        >
          <EyeOff className="size-4" strokeWidth={1.75} />
        </button>
      )}

      <div
        className={cn('relative z-[1] min-w-0 p-5', !isRevealed && 'invisible', contentClassName)}
      >
        {children}
      </div>

      {/* biome-ignore lint/a11y/noAriaHiddenOnFocusable: Hidden only while it cannot be focused. */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          'absolute inset-0 z-[2] block size-full',
          isRevealed && 'pointer-events-none',
        )}
      />

      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 z-[3] grid place-items-center transition-opacity duration-200 motion-reduce:transition-none',
          isRevealed && 'opacity-0',
        )}
      >
        <span className="inline-flex h-8 items-center gap-2 rounded-lg border border-[color-mix(in_oklab,white_80%,black)] bg-[color-mix(in_oklab,white_95%,black)] px-3 text-[13px] font-medium text-[color-mix(in_oklab,white_40%,black)] ring-[6px] ring-[color-mix(in_oklab,white_100%,transparent)] transition-[color,border-color,translate] duration-200 group-hover/tap-reveal:-translate-y-px group-hover/tap-reveal:border-[color-mix(in_oklab,white_70%,black)] group-hover/tap-reveal:text-[color-mix(in_oklab,white_5%,black)] motion-reduce:transition-none dark:border-[color-mix(in_oklab,white_20%,black)] dark:bg-[color-mix(in_oklab,white_10%,black)] dark:text-[color-mix(in_oklab,white_70%,black)] dark:ring-[color-mix(in_oklab,white_5%,black)] dark:group-hover/tap-reveal:border-[color-mix(in_oklab,white_30%,black)] dark:group-hover/tap-reveal:text-[color-mix(in_oklab,white_100%,transparent)]">
          <Eye className="size-[15px]" strokeWidth={1.75} />
          {label}
        </span>
      </div>
    </div>
  );
}

export default TapReveal;
