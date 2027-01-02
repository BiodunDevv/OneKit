import type { CSSProperties } from 'react';

const mix = (part: number, a: string, b: string) => `color-mix(in oklab, ${a} ${part}%, ${b})`;

export const turned = {
  '--background': 'var(--bar)',
  '--foreground': 'var(--bar-text)',
  '--card': 'var(--bar)',
  '--card-foreground': 'var(--bar-text)',
  '--popover': 'var(--bar)',
  '--popover-foreground': 'var(--bar-text)',
  '--muted': mix(88, 'var(--bar)', 'var(--bar-text)'),
  '--muted-foreground': mix(76, 'var(--bar-text)', 'var(--bar)'),
  '--border': mix(78, 'var(--bar)', 'var(--bar-text)'),
  '--primary': 'var(--bar-text)',
  '--primary-foreground': 'var(--bar)',
  '--ring': 'var(--bar-text)',
} as CSSProperties;

export const inverse =
  '[--bar-text:var(--background)] [--bar:var(--foreground)] dark:[--bar:color-mix(in_oklab,var(--foreground)_84%,var(--background))]';

export const navItem =
  'flex h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 font-medium text-sm transition-colors duration-150 hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:bg-foreground/10';

export const nextPicture = 'mt-10 aspect-[6/5] rounded-3xl sm:aspect-[2/1]';
