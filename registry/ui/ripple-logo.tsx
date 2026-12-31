'use client';

import { useReducedMotion } from 'motion/react';
import { type ComponentProps, useEffect, useId, useRef } from 'react';
import { useMessages } from '@/registry/lib/messages';
import { cn } from '@/registry/lib/utils';

export const rippleLogoMessages = { replay: 'Replay {label}' };

export interface RippleLogoProps extends Omit<ComponentProps<'button'>, 'children'> {
  path: string;
  label: string;
  viewBox?: string;
  labels?: Partial<typeof rippleLogoMessages>;
}

function reveal(svg: SVGSVGElement) {
  const drop = svg.querySelector('ellipse');
  const rings = svg.querySelectorAll('circle');
  const lens = svg.querySelector('feDisplacementMap');
  const glass = svg.querySelector('g');
  const mark = svg.querySelector('path');
  if (!drop || !lens || !glass || !mark) return () => {};
  const start = performance.now();
  let frame = 0;
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / 1000);
    const fall = Math.min(1, t / 0.33);
    const splash = Math.max(0, (t - 0.33) / 0.67);
    drop.setAttribute('cy', String(-60 + 110 * fall ** 2));
    drop.setAttribute('rx', String(5 + 35 * splash));
    drop.setAttribute('ry', String(Math.max(0, 7 + 4 * fall - 9 * splash)));
    drop.style.opacity = String(Math.max(0, 1 - 7 * splash));
    rings.forEach((ring, i) => {
      const u = Math.max(0, (splash - i * 0.1) * 1.3);
      ring.setAttribute('r', String(108 * (1 - (1 - Math.min(1, u)) ** 2)));
      ring.style.opacity = String(Math.max(0, 1 - u) * 0.6);
    });
    glass.style.opacity = String(Math.max(0, Math.min(1, splash * 6, 4 * (1 - splash))));
    mark.style.opacity = String(Math.max(0, Math.min(1, splash * 3 - 1.6)));
    lens.setAttribute('scale', String(145 * (1 - splash) ** 3));
    if (t < 1) frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
  return () => cancelAnimationFrame(frame);
}

export function RippleLogo({
  path,
  label,
  viewBox = '0 0 100 100',
  labels,
  className,
  onClick,
  ...props
}: RippleLogoProps) {
  const t = useMessages('rippleLogo', rippleLogoMessages, labels);
  const still = Boolean(useReducedMotion());
  const svg = useRef<SVGSVGElement>(null);
  const stop = useRef<() => void>(undefined);
  const id = useId();

  useEffect(() => {
    if (!svg.current || still) return;
    stop.current = reveal(svg.current);
    return () => stop.current?.();
  }, [still]);

  return (
    <button
      {...props}
      type="button"
      data-slot="ripple-logo"
      aria-label={t('replay', { label })}
      className={cn(
        'grid aspect-[1.8] w-full max-w-2xl cursor-pointer place-items-center overflow-hidden rounded-2xl bg-muted text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || !svg.current || still) return;
        stop.current?.();
        stop.current = reveal(svg.current);
      }}
    >
      <svg aria-hidden="true" ref={svg} className="w-[26%] overflow-visible" viewBox={viewBox}>
        <defs>
          <linearGradient id={`${id}shine`} x2=".35" y2="1">
            <stop stopColor="var(--card)" />
            <stop offset=".37" stopColor="currentColor" stopOpacity=".4" />
            <stop offset=".54" stopColor="var(--card)" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".5" />
          </linearGradient>
          <filter id={`${id}wave`} x="-100%" y="-100%" width="300%" height="300%">
            <feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="2" result="wave" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="wave"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
        <path d={path} fillRule="evenodd" fill="currentColor" />
        <g opacity="0" filter={`url(#${id}wave)`}>
          <path d={path} fillRule="evenodd" fill={`url(#${id}shine)`} />
        </g>
        {[0, 1, 2].map((ring) => (
          <circle
            key={ring}
            cx="50"
            cy="50"
            r="0"
            fill="none"
            stroke="currentColor"
            strokeWidth={2 - ring * 0.5}
            opacity="0"
          />
        ))}
        <ellipse opacity="0" cx="50" cy="50" rx="6" ry="9" fill="currentColor" />
      </svg>
    </button>
  );
}
