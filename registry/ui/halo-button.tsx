'use client';

import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

const sizes = {
  sm: 'min-h-7 px-3 text-[13px]',
  md: 'min-h-9 px-5 text-sm',
  lg: 'min-h-11 px-6 text-base',
};

export type HaloButtonProps = ComponentProps<'button'> & { size?: keyof typeof sizes };

export function HaloButton({ size = 'md', className, children, ...props }: HaloButtonProps) {
  return (
    <button
      data-slot="halo-button"
      className={cn(
        'group relative inline-flex overflow-hidden rounded-full bg-border p-0.5 font-semibold focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none',
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="-translate-1/2 pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[160%] group-disabled:hidden"
      >
        <span className="block size-full animate-spin bg-conic from-ember-from via-ember-to to-transparent [animation-duration:4s] motion-reduce:animate-none" />
      </span>
      <span
        className={cn(
          'relative inline-flex w-full items-center justify-center gap-2 rounded-full bg-card py-1 text-foreground transition-colors group-hover:bg-background group-disabled:text-muted-foreground',
          sizes[size],
        )}
      >
        {children}
      </span>
    </button>
  );
}
