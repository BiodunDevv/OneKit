'use client';

import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { radiusProbe, useRadius } from '@/registry/lib/use-radius';

const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const slope = 50;
const lean = 6;

export interface Dip {
  width: number;
  depth: number;
}

export function cutoutPath(
  width: number,
  height: number,
  notchWidth: number,
  notchHeight: number,
  radius: number,
  dip?: Dip,
) {
  const x = width - notchWidth;
  const y = height - notchHeight;
  const r = Math.max(0, Math.min(radius, x / 2, y / 2));
  const inner = Math.min(r, Math.max(0, notchWidth - r), Math.max(0, notchHeight - r));
  const start = dip ? Math.max(0, width / 2 - dip.width / 2 - lean) : 0;
  const top = dip ? Math.max(0, Math.min(r, start)) : r;
  const near = (slope / 2) * Math.min(1, radius / 24);
  const far = slope - near;
  const arc = (size: number, sweep: 0 | 1, toX: number, toY: number) =>
    `A${size} ${size} 0 0 ${sweep} ${toX} ${toY}`;
  return [
    `M${top} 0`,
    dip
      ? `H${start}c${near} 0 ${far} ${dip.depth} ${slope} ${dip.depth}H${width - start - slope}c${near} 0 ${far} ${-dip.depth} ${slope} ${-dip.depth}`
      : '',
    `H${width - top}`,
    arc(top, 1, width, top),
    `V${y - r}`,
    arc(r, 1, width - r, y),
    `H${x + inner}`,
    arc(inner, 0, x, y + inner),
    `V${height - r}`,
    arc(r, 1, x - r, height),
    `H${r}`,
    arc(r, 1, 0, height - r),
    `V${top}`,
    arc(top, 1, top, 0),
    'Z',
  ].join('');
}

export interface CutoutProps {
  children: ReactNode;
  notch: ReactNode;
  fitHeader?: boolean;
  className?: string;
}

export function Cutout({ children, notch, fitHeader = false, className }: CutoutProps) {
  const [probe, radius] = useRadius<HTMLSpanElement>();
  const box = useRef<HTMLDivElement>(null);
  const corner = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<[number, number, number, number]>();
  const [dip, setDip] = useState<Dip>();

  useBeforePaint(() => {
    const whole = box.current;
    const part = corner.current;
    if (!whole || !part) return;
    const header = fitHeader
      ? whole.closest('[data-slot="case-study"]')?.querySelector<HTMLElement>('[data-notch]')
      : null;
    const bar = header?.previousElementSibling;
    const read = () => {
      setSize([whole.offsetWidth, whole.offsetHeight, part.offsetWidth, part.offsetHeight]);
      if (header && bar instanceof HTMLElement)
        setDip({
          width: header.offsetWidth,
          depth: header.offsetHeight - bar.offsetHeight,
        });
    };
    read();
    const watch = new ResizeObserver(read);
    watch.observe(whole);
    watch.observe(part);
    if (header) watch.observe(header);
    return () => watch.disconnect();
  }, [fitHeader]);

  const shape = size?.[0] ? cutoutPath(...size, radius, dip) : undefined;

  return (
    <div ref={box} data-slot="cutout" className="relative isolate">
      <span ref={probe} aria-hidden="true" className={radiusProbe} />
      {shape ? (
        <svg
          aria-hidden="true"
          data-part="shape"
          className="pointer-events-none absolute inset-0 -z-10 size-full overflow-visible"
        >
          <path d={shape} data-part="pane" className="fill-muted" />
        </svg>
      ) : null}
      <div
        className={cn('overflow-hidden', !shape && 'rounded-3xl bg-muted', className)}
        style={shape ? { clipPath: `path("${shape}")` } : undefined}
      >
        {children}
      </div>
      {shape ? (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        >
          <path d={shape} data-part="line" className="fill-none stroke-transparent" />
        </svg>
      ) : null}
      <div
        ref={corner}
        className={cn('absolute right-0 bottom-0 pt-3 pl-3', !shape && 'bg-background')}
      >
        {notch}
      </div>
    </div>
  );
}
