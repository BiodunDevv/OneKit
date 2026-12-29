'use client';

import { cva } from 'class-variance-authority';
import { ArrowRight, LoaderCircle } from 'lucide-react';
import { Slot } from 'radix-ui';
import {
  type ComponentProps,
  cloneElement,
  isValidElement,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/utils';
import { useChild } from '@/registry/lib/use-child';

const buttonVariants = cva(
  'group/button relative inline-flex max-w-full select-none items-center justify-center gap-2 rounded-full border border-transparent py-1 text-center font-medium transition-[background-color,border-color,color,scale] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 active:not-disabled:scale-[0.97] disabled:cursor-not-allowed aria-busy:cursor-progress motion-reduce:transition-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground',
        secondary:
          'border-border bg-card text-foreground hover:bg-muted disabled:text-muted-foreground',
        outline:
          'border-input bg-transparent text-foreground hover:bg-muted disabled:text-muted-foreground',
        accent:
          'bg-ember-via text-ember-foreground hover:bg-ember-via/90 disabled:bg-muted disabled:text-muted-foreground',
        tonal:
          'bg-primary/10 text-foreground hover:bg-primary/15 disabled:bg-muted disabled:text-muted-foreground',
        success:
          'bg-success text-success-foreground hover:bg-success/90 disabled:bg-muted disabled:text-muted-foreground',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90 disabled:bg-muted disabled:text-muted-foreground',
        ghost:
          'text-muted-foreground hover:bg-muted hover:text-foreground disabled:bg-transparent disabled:text-muted-foreground',
        link: 'text-ring underline underline-offset-4 disabled:text-muted-foreground',
      },
      size: {
        sm: 'min-h-8 px-3 text-xs [--size:2rem]',
        md: 'min-h-10 px-5 text-sm [--size:2.5rem]',
        lg: 'min-h-12 px-6 text-base [--size:3rem]',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export type ButtonOwnProps = {
  variant?:
    | 'primary'
    | 'secondary'
    | 'outline'
    | 'accent'
    | 'tonal'
    | 'success'
    | 'destructive'
    | 'ghost'
    | 'link';
  size?: 'sm' | 'md' | 'lg';
  arrow?: boolean;
  arrowIcon?: ReactNode;
  iconOnly?: boolean;
  loading?: boolean;
  asChild?: boolean;
};

export type ButtonProps = ComponentProps<'button'> & ButtonOwnProps;

export function Button({
  variant = 'primary',
  size = 'md',
  arrow,
  arrowIcon,
  iconOnly = false,
  loading = false,
  asChild = false,
  className,
  children: given,
  onClick,
  ...props
}: ButtonProps) {
  const children = useChild(given);
  const hasArrow = !iconOnly && (arrow ?? arrowIcon !== undefined);
  const spinner = <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" />;

  const content = (label: ReactNode) => (
    <>
      <span
        data-slot="button-label"
        className={cn(
          'inline-flex min-w-0 items-center justify-center gap-2',
          loading && !hasArrow && 'opacity-0',
        )}
      >
        {label}
      </span>
      {loading && !hasArrow && (
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
          {spinner}
        </span>
      )}
      {hasArrow && (
        <span
          data-slot="button-arrow"
          aria-hidden="true"
          className="grid size-4 shrink-0 place-items-center transition-transform group-hover/button:translate-x-0.5 group-data-play/button:translate-x-0.5 motion-reduce:transition-none"
        >
          {loading ? spinner : (arrowIcon ?? <ArrowRight />)}
        </span>
      )}
      {loading && <span className="sr-only">, loading</span>}
    </>
  );

  const shared = {
    ...props,
    'data-slot': 'button',
    'data-variant': variant,
    'data-size': size,
    'aria-busy': loading || undefined,
    'aria-disabled': loading || props['aria-disabled'],
    className: cn(buttonVariants({ variant, size }), iconOnly && 'w-(--size) px-0', className),
    onClick: (event: MouseEvent<HTMLButtonElement>) => {
      if (loading) event.preventDefault();
      else onClick?.(event);
    },
  };

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{ children?: ReactNode }>;
    return (
      <Slot.Root {...shared}>{cloneElement(child, {}, content(child.props.children))}</Slot.Root>
    );
  }

  return <button {...shared}>{content(children)}</button>;
}
