'use client';

import { useReducedMotion } from 'motion/react';
import { type ComponentProps, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { useMessages } from '@/registry/lib/messages';
import { tokenRgb, watchTheme } from '@/registry/lib/theme-watch';
import { cn } from '@/registry/lib/utils';
import {
  DEFAULT_ROWS,
  normalizeRows,
  PARCEL_FACE,
  type ParcelMark,
  type ParcelRows,
} from './config';
import type { mountParcels } from './scene';
import { ParcelStill } from './still';

export type { ParcelBox, ParcelMark, ParcelRows, ParcelSticker } from './config';

export const parcelStackMessages = {
  label: 'A stack of cardboard parcels',
  nudge: 'Push a parcel',
  reset: 'Stack them again',
};

export interface ParcelStackActions {
  nudge: () => void;
  reset: () => void;
}

export interface ParcelStackProps extends Omit<ComponentProps<'div'>, 'children'> {
  cartonColor?: string;
  controls?: (actions: ParcelStackActions) => ReactNode;
  mark?: ParcelMark | false;
  rows?: ParcelRows;
  labels?: Partial<typeof parcelStackMessages>;
}

const control =
  'h-10 rounded-full border bg-card px-4 text-card-foreground text-sm outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring';

function carton(element: Element) {
  const light = tokenRgb(element, '--ember-via');
  const deep = tokenRgb(element, '--ember-from');
  const mix = light.map((part, i) => Math.round((part * 0.6 + (deep[i] ?? 0) * 0.4) * 255));
  return `#${mix.map((part) => part.toString(16).padStart(2, '0')).join('')}`;
}

export function ParcelStack({
  cartonColor,
  controls,
  mark = PARCEL_FACE,
  rows = DEFAULT_ROWS,
  labels,
  className,
  ...props
}: ParcelStackProps) {
  const t = useMessages('parcelStack', parcelStackMessages, labels);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = Boolean(useReducedMotion());
  const layout = useMemo(() => normalizeRows(rows), [rows]);
  const runtime = useRef<ReturnType<typeof mountParcels>>(undefined);
  const [ready, setReady] = useState(false);
  const [tint, setTint] = useState(cartonColor);
  const actions: ParcelStackActions = {
    nudge: () => runtime.current?.nudge(),
    reset: () => runtime.current?.reset(),
  };

  useEffect(() => {
    const host = stage.current;
    if (!host) return;
    const paint = () => setTint(cartonColor ?? carton(host));
    paint();
    return watchTheme(host, paint);
  }, [cartonColor]);

  useEffect(() => {
    const host = stage.current;
    if (still || !tint || !host || !layout.length) return;
    let gone = false;
    const lose = () => {
      runtime.current?.destroy();
      runtime.current = undefined;
      setReady(false);
    };
    const start = async () => {
      const { loadParcels, mountParcels: mount } = await import('./scene');
      await loadParcels();
      if (gone || !canvas.current) return;
      runtime.current = mount(
        host,
        canvas.current,
        { cartonColor: tint, mark, rows: layout },
        lose,
      );
      setReady(true);
    };
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.at(-1)?.isIntersecting) return;
        near.disconnect();
        start().catch(() => setReady(false));
      },
      { rootMargin: '300px' },
    );
    near.observe(host);
    return () => {
      gone = true;
      near.disconnect();
      lose();
    };
  }, [tint, layout, mark, still]);

  const live = ready && !still;

  return (
    <div
      {...props}
      data-slot="parcel-stack"
      data-state={live ? 'ready' : 'still'}
      className={cn('relative isolate h-96 w-full', className)}
    >
      <div ref={stage} className="absolute inset-0 overflow-hidden">
        {live || !tint ? null : (
          <ParcelStill carton={tint} label={t('label')} mark={mark} rows={layout} />
        )}
        <canvas
          ref={canvas}
          role="img"
          aria-label={t('label')}
          hidden={!live}
          className="absolute inset-0 size-full touch-none"
        />
      </div>
      {live
        ? (controls?.(actions) ?? (
            <div className="absolute right-3 bottom-3 flex flex-wrap justify-end gap-2">
              <button type="button" className={control} onClick={actions.nudge}>
                {t('nudge')}
              </button>
              <button type="button" className={control} onClick={actions.reset}>
                {t('reset')}
              </button>
            </div>
          ))
        : null}
    </div>
  );
}
