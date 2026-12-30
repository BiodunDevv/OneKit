'use client';

import { Button } from '@ui-sdk/react/button';
import {
  Children,
  type ComponentProps,
  cloneElement,
  type ReactElement,
  type ReactNode,
} from 'react';

import type { GlassTempo } from './engine';
import { GlassLayer, type GlassMaterial, GlassSwap } from './glass-layer';
import { DEFAULT_SURFACE, type GlassSurface, useGlassSurface } from './glass-surface';

export type GlassButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export type GlassButtonProps = {
  children?: ReactNode;
  material?: GlassMaterial;
  surface?: GlassSurface;
  size?: GlassButtonSize;
  icon?: ReactNode;
  iconPosition?: 'start' | 'end';
  tint?: number;
  pull?: boolean;
  asChild?: boolean;
  tempo?: GlassTempo;
  className?: string;
} & Omit<ComponentProps<typeof Button>, 'children' | 'className' | 'render'>;

const sizes: Record<GlassButtonSize, string> = {
  sm: 'h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5',
  md: 'h-10 gap-2 px-5 text-sm [&_svg]:size-4',
  lg: 'h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]',
  xl: 'h-16 gap-2.5 px-8 text-lg [&_svg]:size-5',
};

const fallback: Record<GlassMaterial, string> = {
  clear:
    'border border-(--glass-shade,black)/10 bg-(--glass-light,white)/60 text-(--glass-ink,black) shadow-sm backdrop-blur-md dark:border-(--glass-light,white)/15 dark:bg-(--glass-light,white)/10 dark:text-(--glass-light,white) data-[glass-tone=dark]:text-(--glass-light,white) data-[glass-tone=light]:text-(--glass-ink,black)',
  tinted: '',
};

export function GlassButton({
  children,
  material = 'clear',
  surface,
  size = 'md',
  icon,
  iconPosition = 'end',
  tint,
  pull = true,
  asChild = false,
  tempo,
  className = '',
  type = 'button',
  ...rest
}: GlassButtonProps) {
  const own = asChild
    ? `${(Children.only(children) as ReactElement<{ className?: string }>).props.className ?? ''} ${className}`
    : className;
  const corners = /(^|\s)!?rounded-/.test(own) ? '' : 'rounded-full';
  const classes = `inline-flex shrink-0 cursor-pointer items-center justify-center ${corners} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${sizes[size]} ${fallback[material]}`;
  const glass = useGlassSurface(
    surface,
    tint === undefined && !own.includes('--glass-tint') ? DEFAULT_SURFACE : 'liquid',
  );
  const content = (label: ReactNode) => (
    <>
      <GlassLayer material={material} surface={glass} tint={tint} pull={pull} />
      {icon && iconPosition === 'start' && <GlassSwap>{icon}</GlassSwap>}
      <GlassSwap>{label}</GlassSwap>
      {icon && iconPosition === 'end' && <GlassSwap>{icon}</GlassSwap>}
    </>
  );
  if (asChild) {
    const child = Children.only(children) as ReactElement<{
      className?: string;
      children?: ReactNode;
    }>;
    return cloneElement(
      child,
      {
        ...rest,
        'data-glass-host': '',
        'data-glass-tempo': tempo,
        className: `${classes} ${child.props.className ?? ''} ${className}`,
      } as Record<string, unknown>,
      content(child.props.children),
    );
  }
  return (
    <Button
      data-glass-host=""
      data-glass-tempo={tempo}
      type={type}
      className={`${classes} ${className}`}
      {...rest}
    >
      {content(children)}
    </Button>
  );
}

export default GlassButton;
