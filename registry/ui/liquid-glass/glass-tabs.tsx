'use client';

import { SegmentedControl, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import type { ReactNode } from 'react';

import { GlassLayer } from './glass-layer';
import { GlassLens } from './glass-lens';
import { DEFAULT_SURFACE, type GlassSurface, useGlassSurface } from './glass-surface';

export type GlassTabOption<T extends string> = {
  value: T;
  label: ReactNode;
  icon?: ReactNode;
  'aria-label'?: string;
};

export type GlassTabsProps<T extends string> = {
  options: readonly GlassTabOption<T>[];
  value: T | null;
  onValueChange: (value: T) => void;
  'aria-label': string;
  orientation?: 'horizontal' | 'vertical';
  name?: string;
  surface?: GlassSurface;
  size?: 'sm' | 'md' | 'lg';
  highlightClassName?: string;
  className?: string;
};

const TRACK = { pointerLight: false };

const COVERED =
  '[[data-glass-over-text]&]:bg-(--glass-wash,whitesmoke)/90 [[data-glass-over-text]&]:backdrop-blur-[3px] dark:[[data-glass-over-text]&]:bg-(--glass-ink,black)/90';
const LABEL_OVER_TEXT =
  '[[data-glass-over-text]_&]:not-hover:text-(--glass-muted,dimgray) dark:[[data-glass-over-text]_&]:not-hover:text-(--glass-faint,darkgray)';

const sizes = {
  sm: 'h-7 px-3 text-xs gap-1.5 [&_svg]:size-3.5',
  md: 'h-8 px-3.5 text-[13px] gap-1.5 [&_svg]:size-4',
  lg: 'h-10 px-4 text-sm gap-2 [&_svg]:size-4',
};

const stacked = {
  sm: 'rounded-[18px]',
  md: 'rounded-[20px]',
  lg: 'rounded-[24px]',
};

export function GlassTabs<T extends string>({
  options,
  value,
  onValueChange,
  orientation = 'horizontal',
  name,
  size = 'md',
  surface,
  highlightClassName,
  className = '',
  ...aria
}: GlassTabsProps<T>) {
  const glass = useGlassSurface(
    surface,
    highlightClassName || /(^|\s)!?bg-/.test(className) ? 'liquid' : DEFAULT_SURFACE,
  ); // (A track or a highlight in a colour of yours is that of `liquid`.)
  const frosted = glass !== 'liquid';
  const highlight =
    highlightClassName ??
    (frosted
      ? 'bg-(--glass-shade,black)/[0.075] dark:bg-(--glass-shade,black)/[0.34]'
      : 'bg-(--glass-light,white) dark:bg-(--glass-ink,black)');
  const vertical = orientation === 'vertical';
  const corners = /(^|\s)!?rounded-/.test(className)
    ? ''
    : vertical
      ? stacked[size]
      : 'rounded-full';
  return (
    <SegmentedControl<T>
      aria-label={aria['aria-label']}
      value={value}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next);
      }}
      orientation={orientation}
      name={name}
      data-glass-host=""
      className={`relative isolate inline-flex ${vertical ? 'flex-col items-stretch' : 'items-center'} gap-1 ${corners} ${frosted ? 'bg-(--glass-light,white)/70 backdrop-blur-md dark:bg-(--glass-ink,black)/70' : `bg-(--glass-shade,black)/[0.05] dark:bg-(--glass-light,white)/[0.08] ${/(^|\s)!?bg-/.test(className) ? '' : COVERED}`} p-1 ${className}`}
    >
      {frosted && <GlassLayer surface={glass} swell={false} optics={TRACK} />}
      <GlassLens value={value} orientation={orientation} surface={glass} />
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <SegmentedControlItem
            key={o.value}
            value={o.value}
            aria-label={o['aria-label']}
            className={`relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 outline-none [[data-glass-moving]_&]:transition-none select-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:shrink-0 ${sizes[size]} ${
              frosted
                ? 'text-(--glass-ink,black) dark:text-(--glass-light,white)'
                : selected
                  ? 'text-(--glass-ink,black) dark:text-(--glass-light,white) [[data-glass-traveling]_&]:text-(--glass-muted,dimgray) dark:[[data-glass-traveling]_&]:text-(--glass-faint,darkgray)'
                  : `text-(--glass-muted,dimgray) hover:text-(--glass-ink,black) dark:text-(--glass-faint,darkgray) dark:hover:text-(--glass-light,white) ${LABEL_OVER_TEXT}`
            }`}
          >
            {selected && (
              <span
                aria-hidden
                data-glass-highlight=""
                className={`absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0 ${highlight}`}
              />
            )}
            {o.icon && <span className="relative z-20 flex">{o.icon}</span>}
            {o.label !== undefined && o.label !== null && o.label !== '' && (
              <span className="relative z-20">{o.label}</span>
            )}
          </SegmentedControlItem>
        );
      })}
    </SegmentedControl>
  );
}

export default GlassTabs;
