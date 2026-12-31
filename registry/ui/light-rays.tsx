'use client';

import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { type BandColors, LightBands } from '@/registry/lib/light-bands';

export interface LightRaysProps extends ComponentProps<'div'> {
  colors?: BandColors;
  seconds?: number;
}

export function LightRays({ colors, seconds, className, children, ...props }: LightRaysProps) {
  return (
    <div
      data-slot="light-rays"
      className={cn(
        'dark relative isolate size-full overflow-hidden bg-background text-foreground',
        className,
      )}
      {...props}
    >
      <div className="absolute inset-0 -z-10 mix-blend-screen">
        <LightBands
          colors={colors}
          seconds={seconds}
          className="[--void:black] [filter:blur(10px)_opacity(50%)_saturate(200%)]"
        />
      </div>
      {children}
    </div>
  );
}
