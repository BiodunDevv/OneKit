'use client';

import { type ReactNode, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export interface GalaxyS24UltraProps {
  /** Screenshot that fills the screen. */
  src?: string;
  /** What the screenshot shows. */
  alt?: string;
  /** Live content, laid over the screen. */
  children?: ReactNode;
  /** Clock, signal and battery along the top. */
  statusBar?: boolean;
  /** Frame finish. Any CSS colour. */
  color?: string;
  /** The S Pen: in its slot, pulled out beside the phone, or left off. */
  pen?: 'in' | 'out' | 'none';
  className?: string;
}

function StatusBar() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const read = () =>
      setTime(
        new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' })
          .formatToParts(new Date())
          .filter((part) => part.type !== 'dayPeriod')
          .map((part) => part.value)
          .join('')
          .trim(),
      );
    read();
    const timer = setInterval(read, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex h-[4.4%] shrink-0 items-center justify-between px-[6%] font-medium text-[3.4cqw] text-foreground tabular-nums">
      <span>{time}</span>
      <svg aria-hidden="true" viewBox="0 0 46 12" className="h-[0.9em] fill-current">
        <path d="M0 9h2.4v3H0zM3.6 6.5H6V12H3.6zM7.2 3.5h2.4V12H7.2zM10.8 0h2.4v12h-2.4z" />
        <path d="M24 12 16 3.6a12 12 0 0 1 16 0z" />
        <path d="M37 1.5h2V0h3v1.5h2V12h-7z" />
      </svg>
    </div>
  );
}

const shade = (color: string, part: number, towards: 'black' | 'white') =>
  `color-mix(in oklab, ${color} ${part}%, ${towards})`;

/** Brushed metal across a flat side: dark at the edges, a highlight just inside. */
const metal = (color: string) =>
  `linear-gradient(90deg, ${shade(color, 70, 'black')}, ${shade(color, 75, 'white')} 0.8%, ${color} 2.4%, ${color} 97.6%, ${shade(color, 75, 'white')} 99.2%, ${shade(color, 70, 'black')})`;

function Pen({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      data-slot="s-pen"
      className="relative flex h-full w-full flex-col items-center drop-shadow-lg"
    >
      {/* Clicker, barrel, side button and tip. */}
      <span className="h-[3%] w-[80%] rounded-t-full" style={{ background: metal(color) }} />
      <span
        className="relative w-full flex-1 rounded-t-[1cqw] rounded-b-[0.5cqw]"
        style={{ background: metal(color) }}
      >
        <span
          className="-translate-x-1/2 absolute bottom-[14%] left-1/2 h-[11%] w-[34%] rounded-full"
          style={{ background: shade(color, 70, 'black') }}
        />
      </span>
      <span
        className="h-[5%] w-full [clip-path:polygon(0_0,100%_0,62%_100%,38%_100%)]"
        style={{ background: shade(color, 75, 'black') }}
      />
    </span>
  );
}

export function GalaxyS24Ultra({
  src,
  alt = '',
  children,
  statusBar = true,
  color = 'var(--input)',
  pen = 'in',
  className,
}: GalaxyS24UltraProps) {
  return (
    <div className={cn('@container relative w-full max-w-72 select-none', className)}>
      {/* 79 by 162.3 millimetres: square shoulders, flat sides, thin even bezels. */}
      <div
        className="relative aspect-[790/1623] rounded-[2.8cqw] p-[1.1cqw] shadow-2xl"
        style={{ background: metal(color) }}
      >
        {/* Volume, then power. */}
        {['top-[19%] h-[11%]', 'top-[37.5%] h-[6.8%]'].map((place) => (
          <span
            key={place}
            aria-hidden="true"
            className={cn('-right-[0.6cqw] absolute w-[0.7cqw] rounded-r-[0.3cqw]', place)}
            style={{ background: shade(color, 75, 'black') }}
          />
        ))}
        {/* Antenna breaks in the frame. */}
        {[
          'top-[8.5%] left-0',
          'top-[8.5%] right-0',
          'bottom-[3.5%] left-0',
          'bottom-[3.5%] right-0',
        ].map((place) => (
          <span
            key={place}
            aria-hidden="true"
            className={cn('absolute h-[0.5%] w-[1.1cqw]', place)}
            style={{ background: shade(color, 55, 'black') }}
          />
        ))}
        {pen === 'in' ? (
          <span
            aria-hidden="true"
            data-slot="s-pen"
            className="-bottom-[0.5cqw] absolute left-[6%] h-[0.8cqw] w-[7cqw] rounded-b-sm"
            style={{ background: shade(color, 70, 'black') }}
          />
        ) : null}
        {/* The earpiece, a slit above the glass. */}
        <span
          aria-hidden="true"
          className="-translate-x-1/2 absolute top-[0.5cqw] left-1/2 h-[0.5cqw] w-[18%] rounded-full"
          style={{ background: shade(color, 45, 'black') }}
        />
        <div className="dark size-full rounded-[2cqw] bg-background p-[1.6cqw]">
          <div className="relative size-full overflow-hidden rounded-[1.2cqw] bg-card">
            {src ? (
              <img src={src} alt={alt} className="absolute inset-0 size-full object-cover" />
            ) : null}
            <div className="relative flex size-full flex-col">
              {statusBar ? <StatusBar /> : null}
              <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
              <span
                aria-hidden="true"
                className="mx-auto mb-[1.6cqw] h-[0.9cqw] w-[32%] shrink-0 rounded-full bg-foreground/70"
              />
            </div>
            <span
              aria-hidden="true"
              className="-translate-x-1/2 absolute top-[1.4%] left-1/2 aspect-square w-[4cqw] rounded-full border-[0.5cqw] border-muted bg-background"
            />
          </div>
        </div>
      </div>
      {pen === 'out' ? (
        <div className="-right-[11cqw] absolute bottom-[3%] h-[88%] w-[6cqw]">
          <Pen color={color} />
        </div>
      ) : null}
    </div>
  );
}
