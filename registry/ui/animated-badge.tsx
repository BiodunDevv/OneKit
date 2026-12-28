'use client';

import { Check, Circle, Info, LoaderCircle, TriangleAlert, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

const statuses = {
  neutral: [Circle, 'border-border text-muted-foreground'],
  info: [Info, 'border-info text-info'],
  success: [Check, 'border-success text-success'],
  warning: [TriangleAlert, 'border-warning text-foreground'],
  danger: [X, 'border-destructive text-destructive'],
  loading: [LoaderCircle, 'border-border text-foreground'],
} as const;

export type AnimatedBadgeProps = ComponentProps<'span'> & {
  status?: keyof typeof statuses;
  children: string;
};

export function AnimatedBadge({
  status = 'neutral',
  className,
  children,
  ...props
}: AnimatedBadgeProps) {
  const still = useReducedMotion();
  const [Icon, colours] = statuses[status];

  return (
    <span
      data-slot="animated-badge"
      className={cn(
        'inline-flex h-8 items-center overflow-hidden rounded-full border bg-card px-3 font-medium text-xs',
        colours,
        className,
      )}
      {...props}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={`${status}-${children}`}
          initial={still ? false : { y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={still ? { opacity: 0, transition: { duration: 0 } } : { y: -14, opacity: 0 }}
          className="inline-flex items-center gap-2"
        >
          <Icon
            aria-hidden="true"
            className={cn(
              'size-3.5',
              status === 'loading' && 'animate-spin motion-reduce:animate-none',
            )}
          />
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
