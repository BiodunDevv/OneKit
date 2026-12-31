'use client';

import { type KeyboardEvent, type PointerEvent, type ReactNode, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface IMacProps {
  src?: string;
  alt?: string;
  children?: ReactNode;
  color?: string;
  live?: boolean;
  height?: number;
  defaultHeight?: number;
  onHeightChange?: (height: number) => void;
  adjustable?: boolean;
  label?: string;
  className?: string;
}

const hold = (value: number) => Math.max(0, Math.min(100, value));

export function IMac({
  src,
  alt = '',
  children,
  color = 'var(--input)',
  live = false,
  height,
  defaultHeight = 60,
  onHeightChange,
  adjustable = true,
  label = 'Screen height',
  className,
}: IMacProps) {
  const root = useRef<HTMLDivElement>(null);
  const [own, setOwn] = useState(defaultHeight);
  const [moving, setMoving] = useState(false);
  const start = useRef<{ y: number; from: number } | null>(null);
  const level = hold(height ?? own);
  const light = `color-mix(in oklab, ${color} 55%, white)`;
  const dark = `color-mix(in oklab, ${color} 70%, black)`;
  const lift = `${(-level / 100) * 6}cqw`;

  const change = (value: number) => {
    const next = Math.round(hold(value));
    if (height === undefined) setOwn(next);
    onHeightChange?.(next);
  };
  const drag = (event: PointerEvent) => {
    if (!start.current || !root.current) return;
    const reach = root.current.clientWidth * 0.06;
    change(start.current.from + ((start.current.y - event.clientY) / reach) * 100);
  };
  const end = () => {
    start.current = null;
    setMoving(false);
  };
  const keys = (event: KeyboardEvent) => {
    const step = {
      ArrowUp: 5,
      ArrowRight: 5,
      ArrowDown: -5,
      ArrowLeft: -5,
      PageUp: 20,
      PageDown: -20,
      Home: -100,
      End: 100,
    }[event.key];
    if (!step) return;
    event.preventDefault();
    change(level + step);
  };

  return (
    <div
      ref={root}
      data-slot="imac"
      className={cn('@container relative w-full max-w-3xl', className)}
    >
      <div className="pt-[6cqw]">
        <div
          className={cn(
            'relative z-10 will-change-transform',
            !moving && 'transition-transform duration-500 ease-out motion-reduce:transition-none',
          )}
          style={{ transform: `translateY(${lift})` }}
        >
          <div
            className="relative rounded-[1.5cqw] p-[0.32cqw] shadow-2xl"
            style={{ background: `linear-gradient(${light}, ${color} 12%, ${color} 88%, ${dark})` }}
          >
            <div className="dark relative rounded-[1.25cqw] bg-background p-[1.15cqw] text-foreground">
              <span
                aria-hidden="true"
                className="-translate-x-1/2 absolute top-[0.3cqw] left-1/2 flex items-center gap-[0.4cqw]"
              >
                <span className="size-[0.55cqw] rounded-full bg-muted" />
                <span
                  className={cn(
                    'size-[0.32cqw] rounded-full transition-colors',
                    live ? 'bg-success' : 'bg-transparent',
                  )}
                />
              </span>
              <div className="@container relative aspect-[16/9] overflow-hidden rounded-[0.35cqw] bg-background">
                {src ? (
                  <img src={src} alt={alt} className="absolute inset-0 size-full object-cover" />
                ) : null}
                <div className="relative size-full overflow-hidden">{children}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="-mt-[7cqw] relative flex flex-col items-center">
        <div
          aria-hidden="true"
          className="h-[17cqw] w-[17cqw]"
          style={{
            background: `linear-gradient(90deg, ${dark}, ${light} 7%, ${color} 16%, ${color} 84%, ${light} 93%, ${dark})`,
          }}
        >
          <div className="h-full bg-[linear-gradient(color-mix(in_oklab,black_38%,transparent)_35%,transparent_85%)]" />
        </div>
        <div
          aria-hidden="true"
          className="relative h-[1.1cqw] w-[24cqw] rounded-t-[0.5cqw] rounded-b-[0.3cqw]"
          style={{ background: `linear-gradient(${light}, ${color} 40%, ${dark})` }}
        />
        <div
          aria-hidden="true"
          className="-mt-[0.4cqw] -z-10 h-[1.6cqw] w-[34cqw] rounded-full opacity-60 blur-[0.9cqw]"
          style={{ background: dark }}
        />
        {adjustable ? (
          <div
            role="slider"
            tabIndex={0}
            aria-label={label}
            aria-orientation="vertical"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(level)}
            onKeyDown={keys}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              start.current = { y: event.clientY, from: level };
              setMoving(true);
            }}
            onPointerMove={drag}
            onPointerUp={end}
            onPointerCancel={end}
            className="absolute top-[7cqw] h-[10cqw] w-[17cqw] cursor-ns-resize touch-none rounded-md focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
          />
        ) : null}
      </div>
    </div>
  );
}
