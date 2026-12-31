'use client';
import { useReducedMotion } from 'motion/react';
import { type ComponentPropsWithRef, useEffect, useRef, useState } from 'react';
import { cn } from '@/registry/lib/utils';
import { mountMeadow } from './renderer';

export type MeadowTextProps = Omit<ComponentPropsWithRef<'div'>, 'children'> & {
  text: string;

  density?: number;

  interactive?: boolean;

  wind?: number;
};

export function MeadowText({
  text,
  density = 1,
  interactive = true,
  wind = 1,
  className,
  ...props
}: MeadowTextProps) {
  const reduced = useReducedMotion();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!canvas.current) {
      return;
    }
    return mountMeadow({
      canvas: canvas.current,
      density: Number.isFinite(density) ? Math.min(1.4, Math.max(0.4, density)) : 1,
      interactive,
      ready: setReady,
      reduced: Boolean(reduced),
      text,
      wind: Number.isFinite(wind) ? Math.min(2, Math.max(0, wind)) : 1,
    });
  }, [density, interactive, reduced, text, wind]);

  return (
    <div
      data-slot="meadow-text"
      {...props}
      className={cn('relative isolate aspect-[2.24] w-full overflow-hidden rounded-2xl', className)}
    >
      <span
        className={cn(
          'sr-only',
          !ready &&
            'not-sr-only absolute inset-x-0 top-[39%] text-center font-bold text-3xl text-foreground',
        )}
      >
        {text}
      </span>
      {!ready && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-[93%] rounded-b-2xl bg-success/20"
        />
      )}

      <canvas className="absolute inset-0 size-full touch-pan-y" ref={canvas} />
    </div>
  );
}
