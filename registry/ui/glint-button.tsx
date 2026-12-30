'use client';

import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

const sizes = {
  sm: 'min-h-8 px-3 text-[13px]',
  md: 'min-h-10 px-5 text-sm',
  lg: 'min-h-12 px-6 text-base',
};

export type GlintButtonProps = ComponentProps<'button'> & { size?: keyof typeof sizes };

export function GlintButton({ size = 'md', className, children, ...props }: GlintButtonProps) {
  return (
    <button
      data-slot="glint-button"
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-primary dark:bg-linear-to-b dark:from-primary dark:to-primary/80 py-1 font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:bg-muted disabled:bg-none disabled:text-muted-foreground',
        sizes[size],
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="-skew-x-12 pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 bg-linear-to-r from-transparent via-ember-via/70 to-transparent transition-[left] duration-700 ease-out group-hover:left-[120%] group-focus-visible:left-[120%] group-data-play:left-[120%] group-disabled:hidden motion-reduce:hidden"
      />
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
