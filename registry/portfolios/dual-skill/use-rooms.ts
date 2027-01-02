'use client';

import {
  type MouseEvent,
  type RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import { homeOf } from '../shared/paths';
import { projectOf, sideOf, titleOf } from './find';
import type { DualContent } from './types';

const openTime = 600;
const wipeTime = 760;
const seamEase = 'cubic-bezier(0.77, 0, 0.175, 1)';

export type Arrival = 'load' | 'open' | 'move';

interface Room {
  path: string;
  by: Arrival;
}

interface RoomsOptions {
  asked: string;
  base: string;
  content: DualContent;
  box: RefObject<HTMLElement | null>;
}

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const plain = (event: MouseEvent) =>
  !(event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);

function toPlace(box: HTMLElement | null, hash: string, behavior: ScrollBehavior = 'instant') {
  const target = hash ? document.getElementById(hash.slice(1)) : null;
  if (target) return target.scrollIntoView({ behavior });
  let near = box?.parentElement;
  while (near && !/auto|scroll/.test(getComputedStyle(near).overflowY)) near = near.parentElement;
  (near && near !== document.body ? near : window).scrollTo({ top: 0, behavior });
}

export function useRooms({ asked, base, content, box }: RoomsOptions) {
  const [room, setRoom] = useState<Room>({ path: asked, by: 'load' });
  const [opening, setOpening] = useState<number | null>(null);
  const goal = useRef(asked);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const read = useCallback(
    (pathname: string) => {
      const home = homeOf(base);
      const full = pathname.replace(/(.)\/$/, '$1');
      const path = home === '/' ? full : full === home ? '/' : full.replace(`${home}/`, '/');
      if (home !== '/' && full !== home && !full.startsWith(`${home}/`)) return null;
      const known =
        path === '/' || path === '/about' || sideOf(path, content) || projectOf(path, content);
      return known ? path : null;
    },
    [base, content],
  );

  const placeOf = useCallback(
    (path: string) => {
      const id = sideOf(path, content)?.id ?? projectOf(path, content)?.side;
      return content.sides.findIndex((side) => side.id === id);
    },
    [content],
  );

  const show = useCallback(
    (path: string, by: Arrival, hash?: string) => {
      flushSync(() => {
        setRoom({ path, by });
        setOpening(null);
      });
      if (hash !== undefined) toPlace(box.current, hash);
      document.getElementById('main')?.focus({ preventScroll: true });
    },
    [box],
  );

  const open = useCallback(
    (path: string, hash: string, side: number) => {
      setOpening(side);
      timer.current = setTimeout(() => {
        const craft = content.sides[side]?.craft;
        const face = () => box.current?.querySelector(`[data-face="${craft}"]`);
        const from = face()?.getBoundingClientRect();
        show(path, 'open', hash);
        const to = face();
        const spot = to?.getBoundingClientRect();
        if (!from || !to?.animate || !spot?.width) return;
        const x = from.left - spot.left;
        const y = from.top - spot.top;
        to.animate(
          [
            {
              transformOrigin: '0 0',
              transform: `translate(${x}px, ${y}px) scale(${from.width / spot.width})`,
            },
            { transformOrigin: '0 0', transform: 'none' },
          ],
          { duration: 1000, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
        );
      }, openTime);
    },
    [box, content, show],
  );

  const wipe = useCallback(
    (path: string, hash: string, side: number) => {
      if (!document.startViewTransition) return show(path, 'move', hash);
      const style = document.createElement('style');
      style.textContent =
        '::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}';
      document.head.append(style);
      const change = document.startViewTransition(() => show(path, 'move', hash));
      const shut = ['inset(0 100% 0 0)', 'inset(0 0 0 100%)'][side] ?? 'inset(100% 0 0 0)';
      const away = ['translateX(7%)', 'translateX(-7%)'][side] ?? 'translateY(-7%)';
      const timing = { duration: wipeTime, easing: seamEase, fill: 'both' } as const;
      change.ready
        .then(() => {
          const page = document.documentElement;
          page.animate(
            { clipPath: [shut, 'inset(0)'] },
            { ...timing, pseudoElement: '::view-transition-new(root)' },
          );
          page.animate(
            { transform: ['none', away] },
            { ...timing, pseudoElement: '::view-transition-old(root)' },
          );
        })
        .catch(() => {});
      change.finished.catch(() => {}).finally(() => style.remove());
    },
    [show],
  );

  const travel = useCallback(
    (path: string, hash = '') => {
      if (path === goal.current) return;
      const from = goal.current;
      goal.current = path;
      clearTimeout(timer.current);
      if (calm()) return show(path, 'load', hash);
      const first = box.current?.querySelector('[data-slot="dual-split"]');
      const near = (first?.getBoundingClientRect().top ?? -innerHeight) > -innerHeight / 2;
      const side = placeOf(path);
      if (from === '/' && sideOf(path, content) && near && !hash) open(path, hash, side);
      else wipe(path, hash, side);
    },
    [box, content, open, show, placeOf, wipe],
  );

  useLayoutEffect(() => {
    const path = history.state?.room === undefined ? null : read(location.pathname);
    if (!path || path === goal.current) return;
    goal.current = path;
    setRoom({ path, by: 'load' });
  }, [read]);

  const last = useRef(asked);
  useEffect(() => {
    if (last.current === asked) return;
    last.current = asked;
    queueMicrotask(() => travel(asked));
  }, [asked, travel]);

  useEffect(() => {
    const back = () => {
      const path = read(location.pathname);
      if (!path || path === goal.current) return;
      clearTimeout(timer.current);
      goal.current = path;
      show(path, calm() ? 'load' : 'move');
    };
    addEventListener('popstate', back);
    return () => {
      removeEventListener('popstate', back);
      clearTimeout(timer.current);
    };
  }, [read, show]);

  const moved = useRef(false);
  useEffect(() => {
    if (room.by !== 'load') moved.current = true;
    if (moved.current && read(location.pathname) === room.path)
      document.title = titleOf(room.path, content);
  }, [room, content, read]);

  const next = (event: MouseEvent) => {
    const link = (event.target as Element).closest('a');
    if (!link || link.target || link.origin !== location.origin || !plain(event)) return null;
    const path = read(link.pathname);
    if (!path || (path === goal.current && link.hash)) return null;
    return { path, hash: link.hash, href: link.href };
  };

  return {
    ...room,
    opening,
    catching: (event: MouseEvent) => {
      if (next(event)) event.preventDefault();
    },
    following: (event: MouseEvent) => {
      const to = next(event);
      if (!to) return;
      event.stopPropagation();
      if (to.path === goal.current) {
        if (room.path === to.path) toPlace(box.current, '', calm() ? 'instant' : 'smooth');
        return;
      }
      if (read(location.pathname) === goal.current)
        history.pushState({ room: to.path }, '', to.href);
      travel(to.path, to.hash);
    },
  };
}
