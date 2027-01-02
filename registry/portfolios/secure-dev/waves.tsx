'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';
import { watchLook } from './scene';

const gap = 11;
const reach = 190;
const ringTime = 1100;

export function Waves({
  from = 'sides',
  className,
}: {
  from?: 'sides' | 'below';
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useStill();

  useEffect(() => {
    const node = canvas.current;
    const pen = node?.getContext('2d');
    if (!node || !pen) return;
    let frame = 0;
    let last = 0;
    let seen = false;
    let color = getComputedStyle(node).color;
    let goal = 0;
    let power = 0;
    let moved = 0;
    const aim = { x: 0, y: 0 };
    const hand = { x: 0, y: 0 };
    const ring = { x: 0, y: 0, from: -ringTime };

    const draw = (time: number) => {
      const wide = node.clientWidth;
      const tall = node.clientHeight;
      pen.clearRect(0, 0, wide, tall);
      pen.fillStyle = color;
      const now = time / 2600;
      const age = (performance.now() - ring.from) / ringTime;
      const wave = age < 1 ? (1 - (1 - age) ** 3) * 340 : -1;
      for (let row = 0; row * gap < tall; row++)
        for (let col = 0; col * gap < wide; col++) {
          const x = (col * gap * 2) / wide - 1;
          const y = (row * gap) / tall;
          const clear =
            from === 'sides'
              ? (Math.abs(x) - 0.42 - y * 0.12) * 1.9
              : Math.max(Math.abs(x) - 0.45, y - 0.72) * 2.2;
          let left = col * gap;
          let top = row * gap;
          let near = 0;
          if (power > 0.01) {
            const dx = left - hand.x;
            const dy = top - hand.y;
            if (Math.abs(dx) < reach && Math.abs(dy) < reach) {
              const far = Math.hypot(dx, dy);
              const close = Math.max(0, 1 - far / reach);
              near = close * close * (3 - 2 * close) * power;
              const push = (near * (1 - close) * 16) / (far || 1);
              left += dx * push;
              top += dy * push;
            }
          }
          if (wave >= 0) {
            const off = Math.abs(Math.hypot(left - ring.x, top - ring.y) - wave);
            if (off < 46) near = Math.max(near, (1 - off / 46) * (1 - age) * 0.9);
          }
          if (clear <= 0 && near < 0.05) continue;
          const flow =
            clear > 0
              ? Math.sin(x * 3.4 + y * 5.5 - now) +
                Math.sin(y * 9 - x * 5 * Math.sign(x) + now * 1.3)
              : -1;
          const room = Math.max(0, Math.min(1, clear));
          const size = room * (flow * 0.5 + 0.5) * 3.4 + near * (1.6 + room * 2.6);
          if (size < 0.5) continue;
          pen.globalAlpha = Math.min(0.85, 0.16 + size * (room ? 0.17 : 0.1));
          pen.fillRect(left - near, top - near, size, size);
        }
    };
    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      if (time - moved > 1400) goal = 0;
      const lively = goal > 0 || power > 0.01 || time - ring.from < ringTime;
      if (!lively && time - last < 32) return;
      const step = Math.min(50, time - last);
      const follow = 1 - Math.exp(-step / 110);
      hand.x += (aim.x - hand.x) * follow;
      hand.y += (aim.y - hand.y) * follow;
      power += (goal - power) * (1 - Math.exp(-step / 240));
      last = time;
      draw(time);
    };
    const size = () => {
      const sharp = Math.min(devicePixelRatio, 2);
      node.width = node.clientWidth * sharp;
      node.height = node.clientHeight * sharp;
      pen.setTransform(sharp, 0, 0, sharp, 0, 0);
      draw(last);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (seen && !still && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const place = (event: PointerEvent) => {
      const box = node.getBoundingClientRect();
      aim.x = event.clientX - box.left;
      aim.y = event.clientY - box.top;
      return aim.y > -reach && aim.y < box.height + reach;
    };
    const move = (event: PointerEvent) => {
      if (!seen) return;
      goal = place(event) ? 1 : 0;
      moved = performance.now();
      if (power < 0.02) Object.assign(hand, aim);
    };
    const press = (event: PointerEvent) => {
      if (!seen || !place(event)) return;
      Object.assign(ring, aim, { from: performance.now() });
      move(event);
    };
    const rest = () => {
      goal = 0;
    };
    if (!still) {
      addEventListener('pointermove', move, { passive: true });
      addEventListener('pointerdown', press, { passive: true });
      addEventListener('pointercancel', rest);
      document.documentElement.addEventListener('pointerleave', rest);
    }
    const resize = new ResizeObserver(size);
    resize.observe(node);
    const view = new IntersectionObserver(([entry]) => {
      seen = Boolean(entry?.isIntersecting);
      run();
    });
    view.observe(node);
    document.addEventListener('visibilitychange', run);
    const stop = watchLook(() => {
      color = getComputedStyle(node).color;
      draw(last);
    });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      view.disconnect();
      document.removeEventListener('visibilitychange', run);
      removeEventListener('pointermove', move);
      removeEventListener('pointerdown', press);
      removeEventListener('pointercancel', rest);
      document.documentElement.removeEventListener('pointerleave', rest);
      stop();
    };
  }, [from, still]);

  return (
    // biome-ignore lint/a11y/noAriaHiddenOnFocusable: a canvas without a tab stop cannot take focus
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 -z-10 size-full text-primary', className)}
    />
  );
}
