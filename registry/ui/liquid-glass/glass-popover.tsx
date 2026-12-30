'use client';

import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  type PopoverProps,
  PopoverTitle,
  PopoverTrigger,
} from '@ui-sdk/react/popover';
import { type ComponentProps, type ReactNode, useContext } from 'react';

import type { GlassTempo } from './engine';
import {
  GlassPopupAnchor,
  GlassPopupContext,
  GlassPopupSurface,
  OVER_CENTER,
  OVER_EDGE,
  spellLabel,
  useGlassPopup,
} from './glass-popup';
import type { GlassSurface } from './glass-surface';

export type GlassPopoverProps = PopoverProps & {
  from?: 'top' | 'bottom';
  tempo?: GlassTempo;
  surface?: GlassSurface;
};

export type GlassPopoverTriggerProps = { children?: ReactNode; className?: string } & Omit<
  ComponentProps<typeof PopoverTrigger>,
  'children' | 'className' | 'render'
>;

export type GlassPopoverContentProps = {
  children?: ReactNode;
  className?: string;
  over?: 'center' | 'edge';
  side?: 'top' | 'bottom';
} & Omit<
  ComponentProps<typeof PopoverContent>,
  'children' | 'className' | 'render' | 'side' | 'inline'
>;

export type GlassPopoverCloseProps = {
  variant?: 'quiet' | 'solid';
  className?: string;
} & Omit<ComponentProps<typeof PopoverClose>, 'className' | 'render'>;

const OVER = {
  center: OVER_CENTER,
  edge: OVER_EDGE,
};

export function GlassPopover({
  children,
  from = 'bottom',
  tempo,
  surface,
  ...options
}: GlassPopoverProps) {
  const popup = useGlassPopup({ opening: 'morph', from, tempo, surface });
  return (
    <Popover {...options}>
      <GlassPopupContext.Provider value={popup}>{children}</GlassPopupContext.Provider>
    </Popover>
  );
}

export function GlassPopoverTrigger({
  children,
  className = '',
  ...rest
}: GlassPopoverTriggerProps) {
  const popup = useContext(GlassPopupContext);
  return (
    <PopoverTrigger
      data-glass-host=""
      className={`inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-(--glass-shade,black)/10 bg-(--glass-light,white)/60 px-5 text-[15px] font-medium whitespace-nowrap text-(--glass-ink,black) outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-(--glass-light,white)/15 dark:bg-(--glass-light,white)/10 dark:text-(--glass-light,white) data-[glass-tone=dark]:text-(--glass-light,white) data-[glass-tone=light]:text-(--glass-ink,black) [&_svg]:size-4 [&_svg]:shrink-0 ${className}`}
      {...rest}
    >
      {popup && <GlassPopupAnchor popup={popup} />}
      <span className="inline-flex items-center gap-[inherit]">{spellLabel(children)}</span>
    </PopoverTrigger>
  );
}

export function GlassPopoverContent({
  children,
  className = '',
  over = 'center',
  side = 'bottom',
  align = 'center',
  sideOffset,
  ...rest
}: GlassPopoverContentProps) {
  const popup = useContext(GlassPopupContext);
  return (
    <PopoverContent
      data-glass-popup=""
      data-glass-skip=""
      side={over === 'center' ? 'bottom' : side}
      align={align}
      sideOffset={sideOffset ?? 0}
      className={`group/glass w-72 max-w-[calc(100vw-1rem)] rounded-[26px] p-4 text-[15px] text-(--glass-ink,black) outline-none data-[glass-tone=dark]:text-(--glass-light,white) data-[glass-tone=light]:text-(--glass-ink,black) ${sideOffset === undefined ? OVER[over] : ''} ${className}`}
      {...rest}
    >
      {popup && <GlassPopupSurface popup={popup} />}
      <GlassPopupContext.Provider value={null}>
        <div data-glass-list="" className="flex flex-col gap-3">
          {children}
        </div>
      </GlassPopupContext.Provider>
    </PopoverContent>
  );
}

export function GlassPopoverTitle({
  className = '',
  ...rest
}: { className?: string } & Omit<ComponentProps<typeof PopoverTitle>, 'className' | 'render'>) {
  return (
    <PopoverTitle
      className={`px-1 text-base font-semibold tracking-tight ${className}`}
      {...rest}
    />
  );
}

export function GlassPopoverDescription({
  className = '',
  ...rest
}: { className?: string } & Omit<
  ComponentProps<typeof PopoverDescription>,
  'className' | 'render'
>) {
  return (
    <PopoverDescription
      className={`-mt-2 px-1 text-sm leading-relaxed opacity-70 ${className}`}
      {...rest}
    />
  );
}

export function GlassPopoverClose({
  variant = 'quiet',
  className = '',
  ...rest
}: GlassPopoverCloseProps) {
  const look =
    variant === 'solid'
      ? 'bg-(--glass-ink,black) text-(--glass-light,white) hover:bg-(--glass-ink,black) group-data-[glass-tone=dark]/glass:bg-(--glass-light,white) group-data-[glass-tone=dark]/glass:text-(--glass-ink,black) group-data-[glass-tone=dark]/glass:hover:bg-(--glass-wash,whitesmoke)'
      : 'bg-current/10 hover:bg-current/15';
  return (
    <PopoverClose
      data-glass-pick=""
      className={`inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap outline-none transition-[background-color,scale] duration-150 select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.97] motion-reduce:active:scale-100 [&_svg]:size-4 [&_svg]:shrink-0 ${look} ${className}`}
      {...rest}
    />
  );
}

export default GlassPopover;
