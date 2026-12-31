'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Slot } from 'radix-ui';
import { type ComponentProps, cloneElement, isValidElement, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

const sizes = {
  sm: 'min-h-8 px-3.5 text-[13px]',
  md: 'min-h-10 px-5 text-sm',
  lg: 'min-h-12 px-6 text-base',
};

export type MetallicButtonProps = ComponentProps<'button'> & {
  size?: keyof typeof sizes;
  asChild?: boolean;
};

export function MetallicButton({
  size = 'md',
  asChild = false,
  className,
  children,
  ...props
}: MetallicButtonProps) {
  const still = useReducedMotion();
  const shared = {
    'data-slot': 'metallic-button',
    className: cn(
      'group relative isolate inline-flex items-center justify-center overflow-hidden rounded-full py-1 font-semibold text-foreground shadow-foreground/15 shadow-lg transition-[scale] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 active:not-disabled:scale-[0.97] disabled:cursor-not-allowed disabled:text-muted-foreground',
      sizes[size],
      className,
    ),
    ...props,
  };
  const content = (inner: ReactNode) => (
    <>
      <motion.span
        aria-hidden="true"
        className="absolute inset-y-0 left-[-20%] -z-30 w-[140%] bg-[linear-gradient(105deg,var(--metal,var(--foreground)),var(--muted-foreground)_14%,var(--card)_26%,var(--muted-foreground)_38%,var(--metal,var(--foreground))_50%,var(--border)_64%,var(--card)_75%,var(--muted-foreground)_87%,var(--metal,var(--foreground)))]"
        animate={still ? undefined : { transform: ['translateX(-8%)', 'translateX(8%)'] }}
        transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' }}
      />
      <span aria-hidden="true" className="-z-20 absolute inset-0.5 rounded-[inherit] bg-background">
        <span className="block size-full rounded-[inherit] bg-card" />
      </span>
      <span
        aria-hidden="true"
        className="-z-10 -skew-x-12 absolute inset-y-0 -left-1/2 w-2/5 bg-linear-to-r from-transparent via-foreground/15 to-transparent transition-[left] duration-700 ease-out group-hover:left-[120%] group-focus-visible:left-[120%] group-data-play:left-[120%] motion-reduce:hidden"
      />
      <span className="inline-flex items-center gap-2 [&_svg]:size-4">{inner}</span>
    </>
  );
  if (asChild && isValidElement<{ children?: ReactNode }>(children)) {
    return (
      <Slot.Root {...shared}>
        {cloneElement(children, {}, content(children.props.children))}
      </Slot.Root>
    );
  }
  return (
    <button type="button" {...shared}>
      {content(children)}
    </button>
  );
}
