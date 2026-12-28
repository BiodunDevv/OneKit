'use client';

import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

const sizes = {
  sm: 'h-8 px-3 text-[13px]',
  md: 'h-10 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
};

export type FlipButtonProps = ComponentProps<'button'> & {
  size?: keyof typeof sizes;
  hoverLabel?: ReactNode;
};

export function FlipButton({
  size = 'md',
  hoverLabel,
  className,
  children,
  ...props
}: FlipButtonProps) {
  const face =
    'col-start-1 row-start-1 flex items-center justify-center gap-2 whitespace-nowrap transition duration-300 ease-out motion-reduce:transition-none';
  return (
    <button
      data-slot="flip-button"
      className={cn(
        'group inline-grid items-center overflow-hidden rounded-full bg-secondary font-semibold text-secondary-foreground hover:bg-primary hover:text-primary-foreground data-play:bg-primary data-play:text-primary-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none disabled:text-muted-foreground',
        sizes[size],
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          face,
          'group-hover:-translate-y-[150%] group-focus-visible:-translate-y-[150%] group-data-play:-translate-y-[150%]',
        )}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          face,
          'translate-y-[150%] group-hover:translate-y-0 group-focus-visible:translate-y-0 group-data-play:translate-y-0',
        )}
      >
        {hoverLabel ?? children}
      </span>
    </button>
  );
}
