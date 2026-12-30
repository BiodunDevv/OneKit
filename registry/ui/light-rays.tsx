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
      className={cn('relative isolate size-full overflow-hidden bg-background', className)}
      {...props}
    >
      <div className="absolute inset-0 -z-10 mix-blend-multiply dark:mix-blend-screen">
        <LightBands
          colors={colors}
          seconds={seconds}
          className="[--void:white] [filter:blur(10px)_invert(100%)] dark:[--void:black] dark:[filter:blur(10px)_opacity(50%)_saturate(200%)]"
        />
      </div>
      {children}
    </div>
  );
}
