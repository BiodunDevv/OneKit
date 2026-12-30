import { Children, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface MarqueeProps {
  children: ReactNode;
  direction?: 'left' | 'right' | 'up' | 'down';
  speed?: number;
  pauseOnHover?: boolean;
  gap?: string;
  className?: string;
  fade?: boolean;
  /** Stops the row where it is. */
  paused?: boolean;
  /** Name read out for the row. */
  label?: string;
}

const frames = `
@keyframes ok-marquee { to { transform: translateX(calc(-100% - var(--gap))); } }
@keyframes ok-marquee-vertical { to { transform: translateY(calc(-100% - var(--gap))); } }
`;

export function Marquee({
  children,
  direction = 'left',
  speed = 30,
  pauseOnHover = false,
  gap = '1rem',
  className,
  fade = true,
  paused = false,
  label = 'Scrolling items',
}: MarqueeProps) {
  const vertical = direction === 'up' || direction === 'down';
  const reverse = direction === 'right' || direction === 'down';
  const items = Children.toArray(children);

  return (
    // biome-ignore lint/a11y/useSemanticElements: A fieldset is for form controls.
    <div
      role="group"
      aria-label={label}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: It scrolls by keyboard when motion is off.
      tabIndex={0}
      className={cn(
        'group relative flex overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring',
        vertical
          ? 'flex-col motion-reduce:overflow-y-auto'
          : 'flex-row motion-reduce:overflow-x-auto',
        fade &&
          !vertical &&
          '[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]',
        fade &&
          vertical &&
          '[mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]',
        className,
      )}
      style={{ '--gap': gap, gap } as React.CSSProperties}
    >
      <style>{frames}</style>
      {[0, 1].map((dup) => (
        <div
          key={dup}
          aria-hidden={dup === 1}
          inert={dup === 1}
          style={{
            animationName: vertical ? 'ok-marquee-vertical' : 'ok-marquee',
            animationDuration: `${speed}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            animationPlayState: paused ? 'paused' : 'running',
            animationDirection: reverse ? 'reverse' : 'normal',
            gap,
          }}
          className={cn(
            'flex shrink-0 items-center',
            vertical ? 'flex-col' : 'flex-row',
            pauseOnHover && 'group-hover:![animation-play-state:paused]',
            'motion-reduce:![animation:none]',
            dup === 1 && 'motion-reduce:hidden',
          )}
        >
          {items.map((child, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: Marquee duplicates static child slots; item order is not mutated.
            <div key={i} className="shrink-0">
              {child}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
