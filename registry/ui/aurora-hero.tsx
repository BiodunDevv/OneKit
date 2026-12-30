'use client';

import { type ComponentProps, useId } from 'react';
import { cn } from '@/lib/utils';
import { type BandColors, LightBands } from '@/registry/lib/light-bands';

export interface AuroraHeroProps extends Omit<ComponentProps<'section'>, 'title'> {
  title?: string;
  colors?: BandColors;
  seconds?: number;
}

const ramp = (id: string, x: number, y: number) =>
  `<radialGradient id='${id}' cx='${x}' cy='${y}' r='1'><stop stop-color='${id}'/><stop stop-color='${id}' offset='1' stop-opacity='0'/></radialGradient>`;
const sheet = (id: string) =>
  `<rect width='1' height='1' fill='url(%23${id})' style='mix-blend-mode:screen'/>`;
const rib = `data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1' color-interpolation-filters='sRGB'><g><rect width='1' height='1' fill='black'/>${sheet('red')}${sheet('green')}${sheet('yellow')}</g><defs>${ramp('yellow', 0, 0)}${ramp('green', 1, 0)}${ramp('red', 0, 1)}</defs></svg>`
  .replaceAll('<', '%3C')
  .replaceAll('>', '%3E')}`;

export function AuroraHero({
  title,
  colors,
  seconds,
  className,
  children,
  ...props
}: AuroraHeroProps) {
  const id = useId().replace(/[^\w-]/g, '');

  return (
    <section
      data-slot="aurora-hero"
      className={cn(
        'relative isolate grid min-h-[31rem] w-full place-content-center overflow-hidden bg-background text-center text-foreground [container-type:inline-size]',
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 mix-blend-multiply [--ink:black] [--void:black] dark:mix-blend-screen dark:[--ink:white] dark:[--void:white]"
      >
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'var(--ink)', filter: `blur(7px) url(#${id}) invert(1)` }}
        >
          <LightBands
            colors={colors}
            seconds={seconds}
            className="[filter:blur(10px)_opacity(50%)_saturate(200%)] dark:[filter:blur(10px)_invert(100%)]"
          />
        </div>
      </div>
      {title ? (
        <h1 className="px-4 font-bold text-[length:calc(1rem+5cqw)] leading-none first-letter:text-[300%]">
          {title}
        </h1>
      ) : null}
      {children}
      <svg aria-hidden="true" className="pointer-events-none absolute size-0">
        <filter id={id} primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
          <feImage
            x="0"
            y="0"
            width=".03"
            height="1"
            href={rib}
            preserveAspectRatio="none"
            result="rib"
          />
          <feTile in="rib" result="ribs" />
          <feGaussianBlur in="ribs" stdDeviation=".0001" edgeMode="none" result="soft" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="soft"
            scale=".08"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
    </section>
  );
}
