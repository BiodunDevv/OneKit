'use client';

import { type ComponentProps, type PointerEvent, useRef } from 'react';
import { cn } from '@/lib/utils';

const blink = '@keyframes ok-blink{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(0.05)}}';

const sizes = {
  sm: {
    outer: 'min-w-24 rounded-xl text-[13px]',
    cover:
      'min-h-9 px-3 group-hover:-rotate-8 group-focus-visible:-rotate-8 group-data-play:-rotate-8',
    eyes: 'right-2.5 bottom-0.5 gap-0.5',
    eye: 'size-3',
    pupil: 'size-1',
  },
  md: {
    outer: 'min-w-40 rounded-2xl text-sm',
    cover:
      'min-h-12 px-5 group-hover:-rotate-12 group-focus-visible:-rotate-12 group-data-play:-rotate-12',
    eyes: 'right-4 bottom-1.5 gap-1',
    eye: 'size-3.5',
    pupil: 'size-1.5',
  },
};

const looks = {
  primary: { paint: 'bg-primary', text: 'text-primary-foreground' },
  quiet: { paint: 'bg-muted', text: 'text-foreground' },
};

export type PeekButtonProps = ComponentProps<'button'> & {
  size?: keyof typeof sizes;
  look?: keyof typeof looks;
};

export function PeekButton({
  size = 'md',
  look: cover = 'primary',
  className,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: PeekButtonProps) {
  const eyes = useRef<HTMLSpanElement>(null);
  const part = sizes[size];

  const look = (x: number, y: number) => {
    eyes.current?.style.setProperty('--x', `${x}px`);
    eyes.current?.style.setProperty('--y', `${y}px`);
  };

  const follow = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(event);
    const box = eyes.current?.getBoundingClientRect();
    if (!box) return;
    const x = event.clientX - (box.left + box.width / 2);
    const y = event.clientY - (box.top + box.height / 2);
    const far = Math.hypot(x, y) || 1;
    const reach = Math.min(far / 24, 1) * 3;
    look((x / far) * reach, (y / far) * reach);
  };

  return (
    <button
      data-slot="peek-button"
      className={cn(
        'group relative inline-grid font-semibold focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50',
        part.outer,
        className,
      )}
      onPointerMove={follow}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        look(0, 0);
      }}
      {...props}
    >
      <style>{blink}</style>
      <span aria-hidden="true" className="absolute inset-0.5 rounded-[inherit] bg-foreground" />
      <span
        ref={eyes}
        aria-hidden="true"
        className={cn(
          'absolute flex animate-[ok-blink_3.4s_linear_infinite] motion-reduce:animate-none',
          part.eyes,
        )}
      >
        {['left', 'right'].map((side) => (
          <span
            key={side}
            className={cn('grid place-items-center rounded-full bg-background', part.eye)}
          >
            <span
              className={cn(
                'translate-x-(--x) translate-y-(--y) rounded-full bg-foreground',
                part.pupil,
              )}
            />
          </span>
        ))}
      </span>
      <span
        className={cn(
          'relative isolate flex origin-[1.25rem_50%] items-center justify-center gap-2 rounded-[inherit] bg-background transition-[rotate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none',
          part.cover,
          looks[cover].text,
        )}
      >
        <span
          aria-hidden="true"
          className={cn('-z-10 absolute inset-0 rounded-[inherit]', looks[cover].paint)}
        />
        {children}
      </span>
    </button>
  );
}
