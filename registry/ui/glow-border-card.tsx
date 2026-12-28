'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface GlowBorderCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;

  width?: string;

  height?: string;

  aspectRatio?: string;

  borderRadius?: string;

  animationDuration?: number;

  gradientColors?: string[];

  borderWidth?: string;

  blurAmount?: string;

  inset?: string;

  colorPreset?: 'nature' | 'ocean' | 'sunset' | 'aurora' | 'custom';

  paused?: boolean;
}

const colorPresets: Record<string, string[]> = {
  nature: [
    'color-mix(in_oklab,_var(--success)_71%,_black)',
    'var(--success)',
    'var(--success)',
    'color-mix(in_oklab,_var(--success)_61%,_white)',
    'color-mix(in_oklab,_var(--success)_88%,_white)',
    'color-mix(in_oklab,_var(--info)_71%,_black)',
    'color-mix(in_oklab,_var(--info)_79%,_black)',
    'var(--info)',
    'var(--info)',
    'color-mix(in_oklab,_var(--success)_71%,_black)',
  ],
  ocean: [
    'color-mix(in_oklab,_var(--info)_71%,_black)',
    'color-mix(in_oklab,_var(--info)_87%,_black)',
    'var(--info)',
    'var(--info)',
    'var(--info)',
    'color-mix(in_oklab,_var(--info)_96%,_white)',
    'color-mix(in_oklab,_var(--info)_79%,_white)',
    'var(--info)',
    'var(--info)',
    'color-mix(in_oklab,_var(--info)_71%,_black)',
  ],
  sunset: [
    'var(--ember-via)',
    'var(--ember-via)',
    'var(--ember-via)',
    'var(--ember-via)',
    'var(--ember-via)',
    'color-mix(in_oklab,_var(--ember-via)_96%,_white)',
    'var(--warning)',
    'var(--ember-via)',
    'var(--ember-via)',
    'var(--ember-via)',
  ],
  aurora: [
    'var(--success)',
    'var(--success)',
    'color-mix(in_oklab,_var(--success)_96%,_white)',
    'color-mix(in_oklab,_var(--info)_82%,_white)',
    'color-mix(in_oklab,_var(--info)_61%,_white)',
    'color-mix(in_oklab,_var(--info)_53%,_white)',
    'color-mix(in_oklab,_var(--info)_79%,_white)',
    'color-mix(in_oklab,_var(--info)_78%,_white)',
    'color-mix(in_oklab,_var(--info)_88%,_white)',
    'var(--success)',
  ],
  custom: [
    'color-mix(in_oklab,_var(--success)_71%,_black)',
    'var(--success)',
    'color-mix(in_oklab,_var(--success)_88%,_white)',
    'color-mix(in_oklab,_var(--info)_71%,_black)',
    'var(--info)',
    'color-mix(in_oklab,_var(--info)_71%,_black)',
    'var(--info)',
    'var(--ember-via)',
    'var(--ember-via)',
    'var(--warning)',
  ],
};

export const GlowBorderCard = React.forwardRef<HTMLDivElement, GlowBorderCardProps>(
  (
    {
      children,
      className,
      width = '320px',
      height,
      aspectRatio = '1',
      borderRadius = '0.75rem',
      animationDuration = 4,
      gradientColors,
      borderWidth = '1.25em',
      blurAmount = '0.75em',
      inset = '-1em',
      colorPreset = 'custom',
      paused = false,
      style,
      ...props
    },
    ref,
  ) => {
    const colors = gradientColors || colorPresets[colorPreset] || colorPresets.custom;

    const colorVars: Record<string, string> = {};
    for (let i = 0; i < 10; i++) {
      colorVars[`--glow-color-${i + 1}`] = colors![i % colors!.length]!;
    }

    return (
      <div
        ref={ref}
        className={cn(
          'relative overflow-hidden grid place-content-center isolate',
          'bg-[color-mix(in_oklab,color-mix(in_oklab,white_95%,black)_50%,transparent)] dark:bg-[color-mix(in_oklab,color-mix(in_oklab,white_10%,black)_60%,transparent)] backdrop-blur-md',
          className,
        )}
        style={
          {
            width: width,
            height: height || 'auto',
            aspectRatio: height ? 'unset' : aspectRatio,
            borderRadius: borderRadius,
            '--glow-animation-duration': `${animationDuration}s`,
            ...colorVars,
            ...style,
          } as React.CSSProperties
        }
        {...props}
      >
        <style>{`
          @property --glow-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
          @keyframes glow-angle-rotate { to { --glow-angle: 1turn; } }
          .glow-conic {
            border-image: conic-gradient(from var(--glow-angle),
              var(--glow-color-1), var(--glow-color-2), var(--glow-color-3), var(--glow-color-4),
              var(--glow-color-5), var(--glow-color-6), var(--glow-color-7), var(--glow-color-8),
              var(--glow-color-9), var(--glow-color-10), var(--glow-color-1)) 1;
            animation: glow-angle-rotate var(--glow-animation-duration, 4s) linear infinite;
          }
          @media (prefers-reduced-motion: reduce) { .glow-conic { animation: none; } }
        `}</style>
        <div
          className={cn(
            'absolute -z-10',
            'border-solid rounded-[inherit]',
            'glow-conic',
            paused && '[animation-play-state:paused]',
          )}
          style={{
            inset: inset,
            borderWidth: borderWidth,
            filter: `blur(${blurAmount})`,
          }}
        />

        <div className="relative z-10 w-full h-full bg-transparent flex items-center justify-center p-4">
          {children}
        </div>
      </div>
    );
  },
);

GlowBorderCard.displayName = 'GlowBorderCard';

export default GlowBorderCard;
