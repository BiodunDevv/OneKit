'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface StackedLogosProps {
  logoGroups: React.ReactNode[][];
  duration?: number;
  stagger?: number;
  logoWidth?: string;
  className?: string;
}

export const StackedLogos = ({
  logoGroups,
  duration = 30,
  stagger = 0,
  logoWidth = '200px',
  className,
}: StackedLogosProps) => {
  const itemCount = logoGroups[0]?.length || 0;
  const columns = logoGroups.length;
  const containerRef = React.useRef<HTMLDivElement>(null);
  const gridRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = React.useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !gridRef.current) return;

    const rect = gridRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    containerRef.current.style.setProperty('--mouse-x', `${x}px`);
    containerRef.current.style.setProperty('--mouse-y', `${y}px`);
  }, []);

  const borderWidth = parseInt(logoWidth) || 200;
  const cellHeight = 128;

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: Pointer decoration only; nothing is lost without it.
    <div
      ref={containerRef}
      className={cn('stacked-logos relative w-auto max-w-full overflow-x-clip', className)}
      style={
        {
          '--duration': duration,
          '--items': itemCount,
          '--lists': columns,
          '--stagger': stagger,
          '--logo-width': logoWidth,
          '--cell-height': `${cellHeight}px`,
        } as React.CSSProperties
      }
      onMouseMove={handleMouseMove}
    >
      <style>{`
        .stacked-logos:hover .stacked-logos__glow,
        .stacked-logos:hover .stacked-logos__border-glow { opacity: 1; }
        .stacked-logos__cell { --base-delay: calc(sin((var(--index) / var(--lists)) * 45deg) * var(--stagger)); }
        .stacked-logos__logo {
          animation: stacked-logos-appear calc(var(--duration) * 1s) infinite both;
          animation-delay: calc((var(--duration) / var(--items)) * (var(--items) - var(--i)) * -1s + (var(--base-delay, 0) * 1s));
        }
        @keyframes stacked-logos-appear {
          0%, 25%, 100% { opacity: 0; filter: blur(4px); }
          5%, 20% { opacity: 1; filter: blur(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .stacked-logos__logo { animation: none; }
          [data-logo] ~ [data-logo] .stacked-logos__logo { opacity: 0; }
        }
      `}</style>
      <div
        ref={gridRef}
        className="grid relative mx-auto w-fit"
        style={{
          gridTemplateColumns: `repeat(${columns}, ${logoWidth})`,
        }}
      >
        <div
          className="stacked-logos__glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 z-10"
          style={{
            background:
              'radial-gradient(500px circle at var(--mouse-x, 0) var(--mouse-y, 0), color-mix(in oklab, var(--warning) 10%, transparent), transparent 70%)',
          }}
        />

        <div
          className="stacked-logos__border-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 z-20"
          style={{
            background:
              'radial-gradient(600px circle at var(--mouse-x, 0) var(--mouse-y, 0), var(--warning), transparent 40%)',
            maskImage: `
                            repeating-linear-gradient(to right, transparent, transparent calc(${logoWidth} - 1px), black calc(${logoWidth} - 1px), black ${logoWidth}),
                            linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent calc(100% - 1px), black calc(100% - 1px), black 100%)
                        `,
            WebkitMaskImage: `
                            repeating-linear-gradient(to right, transparent, transparent calc(${logoWidth} - 1px), black calc(${logoWidth} - 1px), black ${logoWidth}),
                            linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent calc(100% - 1px), black calc(100% - 1px), black 100%)
                        `,
            maskComposite: 'add',
            WebkitMaskComposite: 'source-over',
          }}
        />

        <div
          className="stacked-logos__border-glow pointer-events-none absolute top-0 bottom-0 left-0 w-px opacity-0 transition-opacity duration-300 z-20"
          style={{
            background:
              'radial-gradient(600px circle at var(--mouse-x, 0) var(--mouse-y, 0), var(--warning), transparent 40%)',
          }}
        />

        {logoGroups.map((logos, groupIndex) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: A fixed list; order never changes.
            key={groupIndex}
            className="stacked-logos__cell relative grid"
            style={
              {
                '--index': groupIndex,
                gridTemplate: '1fr / 1fr',
              } as React.CSSProperties
            }
          >
            <div className="absolute top-0 bottom-0 right-0 w-px bg-[color-mix(in_oklab,white_80%,black)] dark:bg-[color-mix(in_oklab,white_20%,black)]" />
            <div className="absolute left-0 right-0 bottom-0 h-px bg-[color-mix(in_oklab,white_80%,black)] dark:bg-[color-mix(in_oklab,white_20%,black)]" />
            <div className="absolute left-0 right-0 top-0 h-px bg-[color-mix(in_oklab,white_80%,black)] dark:bg-[color-mix(in_oklab,white_20%,black)]" />
            {groupIndex === 0 && (
              <div className="absolute top-0 bottom-0 left-0 w-px bg-[color-mix(in_oklab,white_80%,black)] dark:bg-[color-mix(in_oklab,white_20%,black)]" />
            )}

            {logos.map((logo, logoIndex) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: A fixed list; order never changes.
                key={logoIndex}
                className="stacked-logos__item col-start-1 row-start-1 grid place-items-center py-16 px-8"
                data-logo
                style={{ '--i': logoIndex } as React.CSSProperties}
              >
                <div className="stacked-logos__logo w-full h-8 flex items-center justify-center [&>svg]:h-full [&>svg]:w-auto [&>svg]:fill-[color-mix(in_oklab,white_30%,black)] dark:[&>svg]:fill-[color-mix(in_oklab,white_70%,black)] [&>img]:h-full [&>img]:w-auto [&>img]:object-contain [&>img]:grayscale [&>img]:brightness-50 dark:[&>img]:brightness-125">
                  {logo}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

StackedLogos.displayName = 'StackedLogos';

export default StackedLogos;
