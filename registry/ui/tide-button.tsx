'use client';

import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

const sizes = {
  sm: 'min-h-8 px-3 text-[13px]',
  md: 'min-h-10 px-5 text-sm',
  lg: 'min-h-12 px-6 text-base',
};

export type TideButtonProps = ComponentProps<'button'> & { size?: keyof typeof sizes };

export function TideButton({ size = 'md', className, children, ...props }: TideButtonProps) {
  return (
    <button
      data-slot="tide-button"
      className={cn(
        'group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-input bg-card py-1 font-semibold text-foreground transition-colors duration-300 hover:border-ember-via hover:text-ember-foreground focus-visible:text-ember-foreground data-play:border-ember-via data-play:text-ember-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none disabled:border-border disabled:text-muted-foreground motion-reduce:transition-none',
        sizes[size],
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="-z-10 absolute inset-0 translate-y-full bg-linear-to-t from-ember-via to-ember-to transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 group-data-play:translate-y-0 motion-reduce:transition-none"
      />
      {children}
    </button>
  );
}
