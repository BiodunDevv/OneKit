'use client';

import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { cn } from '@/lib/utils';

export const themeReveals = [
  'down',
  'up',
  'left',
  'right',
  'diagonal',
  'circle',
  'blinds',
  'columns',
] as const;

export type ThemeReveal = (typeof themeReveals)[number];

function comb(count: number, upright: boolean, open: number) {
  const points: string[] = [];
  for (let index = 0; index < count; index++) {
    const from = (index / count) * 100;
    const to = from + (open * 100) / count;
    const corners = [
      [from, 0],
      [to, 0],
      [to, 100],
      [from, 100],
      [from, 0],
    ];
    for (const [a = 0, b = 0] of corners) {
      points.push(upright ? `${a}% ${b}%` : `${b}% ${a}%`);
    }
  }
  return `polygon(${points.join(', ')})`;
}

function clips(reveal: ThemeReveal, x: number, y: number): [string, string] {
  const all = 'inset(0 0 0 0)';
  switch (reveal) {
    case 'down':
      return ['inset(0 0 100% 0)', all];
    case 'up':
      return ['inset(100% 0 0 0)', all];
    case 'left':
      return ['inset(0 0 0 100%)', all];
    case 'right':
      return ['inset(0 100% 0 0)', all];
    case 'diagonal':
      return ['polygon(0 0, 0 0, 0 0)', 'polygon(0 0, 200% 0, 0 200%)'];
    case 'circle':
      return [`circle(0% at ${x}px ${y}px)`, `circle(150% at ${x}px ${y}px)`];
    case 'blinds':
      return [comb(8, false, 0), comb(8, false, 1)];
    case 'columns':
      return [comb(10, true, 0), comb(10, true, 1)];
  }
}

/** Runs a theme change and uncovers the new theme with the chosen shape. */
export function revealTheme(
  change: () => void,
  reveal: ThemeReveal = 'circle',
  origin?: { x: number; y: number },
) {
  if (
    !document.startViewTransition ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    change();
    return;
  }
  const style = document.createElement('style');
  style.textContent =
    '::view-transition{pointer-events:none}::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}';
  document.head.append(style);

  const transition = document.startViewTransition(() => {
    const running = new Set(document.getAnimations());
    flushSync(change);
    for (const fade of document.getAnimations()) {
      if (fade instanceof CSSTransition && !running.has(fade)) fade.finish();
    }
  });
  transition.ready.then(
    () => {
      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? window.innerHeight / 2;
      document.documentElement.animate(
        { clipPath: clips(reveal, x, y) },
        {
          duration: 380,
          easing: 'cubic-bezier(0.2, 0, 0, 1)',
          fill: 'both',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    },
    () => {},
  );
  transition.finished.finally(() => style.remove());
}

export interface ThemeToggleProps {
  /** How the new theme is uncovered. */
  reveal?: ThemeReveal;
  /** Set this and `onDarkChange` to keep the theme yourself. */
  dark?: boolean;
  onDarkChange?: (dark: boolean) => void;
  className?: string;
  label?: string;
}

export function ThemeToggle({
  reveal = 'circle',
  dark,
  onDarkChange,
  className,
  label,
}: ThemeToggleProps) {
  const [own, setOwn] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const read = () => setOwn(root.classList.contains('dark'));
    read();
    const watch = new MutationObserver(read);
    watch.observe(root, { attributeFilter: ['class'] });
    return () => watch.disconnect();
  }, []);

  const isDark = dark ?? own;
  const Icon = isDark ? Moon : Sun;

  return (
    <button
      type="button"
      aria-label={label ?? (isDark ? 'Switch to light theme' : 'Switch to dark theme')}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        revealTheme(
          () => {
            document.documentElement.classList.toggle('dark', !isDark);
            setOwn(!isDark);
            onDarkChange?.(!isDark);
          },
          reveal,
          { x: box.x + box.width / 2, y: box.y + box.height / 2 },
        );
      }}
      className={cn(
        'grid size-10 place-items-center rounded-full border border-input bg-card text-foreground transition-transform focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 active:scale-95',
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-4" />
    </button>
  );
}
