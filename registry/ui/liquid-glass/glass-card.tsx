'use client';

import { type CSSProperties, type HTMLAttributes, type ReactNode, useMemo } from 'react';
import { glassColors } from '@/lib/glass-colors';

import { GlassLayer, type GlassMaterial, type GlassOptics } from './glass-layer';
import { type GlassLook, type GlassSurface, useGlassSurface } from './glass-surface';

export type GlassCardProps = {
  children?: ReactNode;
  material?: GlassMaterial;
  surface?: GlassSurface | 'clear';
  tintAmount?: 'clear' | 'default' | 'tinted' | number;
  tintColor?: string;
  adaptive?: boolean;
  tint?: number;
  blur?: number;
  live?: boolean;
  optics?: GlassOptics;
  className?: string;
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'>;

const CARD_OPTICS: GlassOptics = {
  bendMode: 'radial',
  borderColor: glassColors.black,
  borderAlpha: 0,
  borderWidth: 0.95,
  outlineColor: glassColors.black,
  outlineAlpha: 0,
  outlineWidth: 0.1,
  frostMix: 1,
  frostEdge: 1,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
};
const SHADOW =
  '0 16.5px 36px color-mix(in srgb, black 8%, transparent), 0 26.4px 55.9px color-mix(in srgb, black 8%, transparent)';
const TINT = 0.85;
const DARK = {
  tintColor: glassColors.smoke,
  tint: 0.62,
  borderColor: glassColors.white,
  borderAlpha: 0.45,
  outlineColor: glassColors.black,
  outlineAlpha: 0.17,
};
const BLUR = 3;

const fallback: Record<GlassMaterial, string> = {
  clear:
    'border border-transparent bg-(--glass-light,white)/(--glass-card-tint) text-(--glass-ink,black) backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-(--glass-light,white)/45 dark:bg-(--glass-ink,black)/(--glass-card-tint-dark) dark:text-(--glass-light,white) data-[glass-tone=dark]:text-(--glass-light,white) data-[glass-tone=light]:text-(--glass-ink,black)',
  tinted: '',
};

const AMOUNT = { clear: 0, default: 0.5, tinted: 1 };

export function GlassCard({
  children,
  material = 'clear',
  surface: ownSurface,
  tintAmount = 'default',
  tintColor,
  adaptive = true,
  tint,
  blur: ownBlur,
  live = false,
  optics,
  className = '',
  style,
  ...rest
}: GlassCardProps) {
  const around = useGlassSurface(
    ownSurface === 'clear' ? undefined : ownSurface,
    tint === undefined && ownBlur === undefined && !optics ? 'frosted' : 'liquid',
  );
  const surface = ownSurface === 'clear' ? ownSurface : around;
  const made: GlassLook = {
    amount: typeof tintAmount === 'number' ? tintAmount : AMOUNT[tintAmount],
    color: tintColor,
    adaptive,
  };
  const blur = ownBlur ?? BLUR;
  const corners = /(^|\s)!?rounded-/.test(className) ? '' : 'rounded-[28px]';
  const look = {
    '--glass-card-tint': `${Math.min(1, Math.max(0, tint ?? TINT)) * 100}%`,
    '--glass-card-tint-dark': `${Math.min(1, Math.max(0, tint ?? DARK.tint)) * 100}%`,
    '--glass-card-blur': `${Math.max(0, blur)}px`,
  } as CSSProperties;
  const glass = useMemo<GlassOptics>(
    () => ({
      ...CARD_OPTICS,
      ...optics,
      dark: {
        tintColor: DARK.tintColor,
        tint: tint ?? DARK.tint,
        borderColor: optics?.borderColor ?? DARK.borderColor,
        borderAlpha: optics?.borderAlpha ?? DARK.borderAlpha,
        outlineColor: optics?.outlineColor ?? DARK.outlineColor,
        outlineAlpha: optics?.outlineAlpha ?? DARK.outlineAlpha,
        ...optics?.dark,
      },
    }),
    [optics, tint],
  );
  return (
    <div
      data-glass-host=""
      className={`${corners} ${fallback[material]} ${className}`}
      style={{ ...look, ...style }}
      {...rest}
    >
      <GlassLayer
        material={material}
        surface={surface}
        darkSurface={surface === 'hybrid' ? 'liquid' : undefined}
        look={made}
        tint={tint ?? TINT}
        blur={blur}
        live={live}
        swell={false}
        optics={glass}
      />
      {((surface !== 'frosted' && surface !== 'clear') || material !== 'clear') && (
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-0 rounded-[inherit] ${surface === 'hybrid' && material === 'clear' ? 'hidden dark:block [[data-glass-tone=dark]>&]:block [[data-glass-tone=light]>&]:hidden' : ''}`}
          style={{ zIndex: -2, boxShadow: SHADOW }}
        />
      )}
      {children}
    </div>
  );
}

export default GlassCard;
