'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useMessages } from '@/registry/lib/messages';
import { token, watchTheme } from '@/registry/lib/theme-watch';
import { cn } from '@/registry/lib/utils';

export const swingingBadgeMessages = {
  badge: '{name}, {detail}, {serial}',
  swing: "Swing {name}'s badge. Use the arrow keys.",
};

export interface SwingingBadgeProps {
  firstName: string;
  lastName?: string;
  detail?: string;
  serial?: string;
  labels?: Partial<typeof swingingBadgeMessages>;
  className?: string;
}

export function SwingingBadge({
  firstName,
  lastName,
  detail = 'Studio pass',
  serial = 'Studio 01',
  labels,
  className,
}: SwingingBadgeProps) {
  const t = useMessages('swingingBadge', swingingBadgeMessages, labels);
  const still = Boolean(useReducedMotion());
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const control = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);
  const [theme, setTheme] = useState(0);

  useEffect(() => {
    const host = stage.current;
    if (!host) return;
    const colours = () =>
      ['--background', '--card', '--foreground', '--primary']
        .map((name) => token(host, name))
        .join();
    let seen = colours();
    return watchTheme(host, () => {
      if (colours() === seen) return;
      seen = colours();
      setTheme((count) => count + 1);
    });
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: A new theme paints the badge again.
  useEffect(() => {
    setReady(false);
    const host = stage.current;
    if (still || !host) return;
    let gone = false;
    let dispose: (() => void) | undefined;
    const start = async () => {
      const [{ mountBadge }, { loadPhysics }] = await Promise.all([
        import('./scene'),
        import('./rig'),
      ]);
      await loadPhysics();
      if (gone || !canvas.current || !control.current) return;
      dispose = mountBadge(
        host,
        canvas.current,
        control.current,
        { firstName, lastName, detail, serial },
        () => setReady(false),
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
      dispose?.();
    };
  }, [firstName, lastName, detail, serial, still, theme]);

  const live = ready && !still;
  const values = { name: [firstName, lastName].filter(Boolean).join(' '), detail, serial };

  return (
    <div
      ref={stage}
      data-slot="swinging-badge"
      data-state={live ? 'ready' : 'still'}
      className={cn('relative h-112 w-full overflow-hidden', className)}
    >
      {live ? null : (
        <div
          role="img"
          aria-label={t('badge', values)}
          className="absolute inset-0 flex flex-col items-center"
        >
          <span className="h-[34%] w-3 bg-foreground" />
          <span className="-mt-2 h-5 w-3 rounded-full border-2 border-muted-foreground" />
          <span className="-mt-1 flex aspect-[.7] w-36 flex-col rounded-md border bg-card p-3 text-card-foreground shadow-md">
            <span className="text-muted-foreground text-xs">{serial}</span>
            <span className="my-auto font-serif text-2xl italic leading-tight">
              {firstName}
              {lastName ? <br /> : null}
              {lastName}
            </span>
            <span className="border-t pt-1 text-[10px] uppercase">{detail}</span>
          </span>
        </div>
      )}
      <div
        aria-hidden="true"
        className={cn('pointer-events-none absolute inset-0', !live && 'invisible')}
      >
        <canvas key={theme} ref={canvas} className="block size-full" />
      </div>
      <button
        ref={control}
        type="button"
        hidden={!live}
        aria-label={t('swing', values)}
        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
        className="absolute top-0 left-0 cursor-grab touch-none rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing"
      />
    </div>
  );
}
