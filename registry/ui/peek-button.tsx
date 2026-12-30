'use client';

import { type ComponentProps, type PointerEvent, useRef } from 'react';
import { cn } from '@/lib/utils';

const blink = '@keyframes ok-blink{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(0.05)}}';

export type PeekButtonProps = ComponentProps<'button'>;

export function PeekButton({
  className,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: PeekButtonProps) {
  const eyes = useRef<HTMLSpanElement>(null);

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
        'group relative inline-grid min-w-40 rounded-2xl bg-foreground font-semibold text-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50',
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
      <span
        ref={eyes}
        aria-hidden="true"
        className="absolute right-4 bottom-1.5 flex animate-[ok-blink_3.4s_linear_infinite] gap-1 motion-reduce:animate-none"
      >
        {['left', 'right'].map((side) => (
          <span key={side} className="grid size-3.5 place-items-center rounded-full bg-background">
            <span className="size-1.5 translate-x-(--x) translate-y-(--y) rounded-full bg-foreground" />
          </span>
        ))}
      </span>
      <span className="relative flex min-h-12 origin-[1.25rem_50%] items-center justify-center gap-2 rounded-[inherit] bg-primary px-5 text-primary-foreground transition-[rotate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-12 group-focus-visible:-rotate-12 group-data-play:-rotate-12 motion-reduce:transition-none">
        {children}
      </span>
    </button>
  );
}
