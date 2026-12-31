'use client';

import { useReducedMotion } from 'motion/react';
import { type ComponentProps, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export interface ParticleTextProps extends ComponentProps<'div'> {
  text: string;
  gap?: number;
}

type Dot = { x: number; y: number; hx: number; hy: number; vx: number; vy: number; warm: boolean };

/** A word made of dots that scatter from the pointer and spring back. */
export function ParticleText({ text, gap = 5, className, ...props }: ParticleTextProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion() ?? false;

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const pointer = { x: -999, y: -999 };
    let dots: Dot[] = [];
    let ink = '';
    let warm = '';
    let frame = 0;
    let width = 0;
    let height = 0;

    let before = 0;

    function paint() {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      for (const tone of [false, true]) {
        context.fillStyle = tone ? warm : ink;
        context.beginPath();
        for (const dot of dots) {
          if (dot.warm !== tone) continue;
          context.moveTo(dot.x, dot.y);
          context.arc(dot.x, dot.y, gap * 0.34, 0, Math.PI * 2);
        }
        context.fill();
      }
    }

    function step(now: number) {
      const pace = before ? Math.min(2.5, (now - before) / (1000 / 60)) : 1;
      const drag = 0.82 ** pace;
      before = now;
      let moving = false;
      for (const dot of dots) {
        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance < 60) {
          const push = ((60 - distance) / 60) * 3 * pace;
          dot.vx += (dx / distance) * push;
          dot.vy += (dy / distance) * push;
        }
        dot.vx = (dot.vx + (dot.hx - dot.x) * 0.06 * pace) * drag;
        dot.vy = (dot.vy + (dot.hy - dot.y) * 0.06 * pace) * drag;
        dot.x += dot.vx * pace;
        dot.y += dot.vy * pace;
        if (Math.abs(dot.vx) + Math.abs(dot.vy) > 0.05) moving = true;
      }
      paint();
      frame = moving ? requestAnimationFrame(step) : 0;
      if (!moving) before = 0;
    }

    function colours() {
      if (!canvas) return;
      const style = getComputedStyle(canvas);
      ink = style.color;
      warm = style.getPropertyValue('--ember-via').trim() || ink;
    }

    function build() {
      if (!canvas || !context) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      const ratio = window.devicePixelRatio || 1;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      colours();
      const family = getComputedStyle(canvas).fontFamily;
      context.font = `800 100px ${family}`;
      const size = Math.min(height * 0.8, (100 * width * 0.92) / context.measureText(text).width);
      context.font = `800 ${size}px ${family}`;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = ink;
      context.clearRect(0, 0, width, height);
      context.fillText(text, width / 2, height / 2);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      dots = [];
      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          const index = (Math.floor(y * ratio) * canvas.width + Math.floor(x * ratio)) * 4 + 3;
          if ((pixels[index] ?? 0) < 128) continue;
          const spread = still ? 0 : 40;
          dots.push({
            x: x + (Math.random() - 0.5) * spread,
            y: y + (Math.random() - 0.5) * spread,
            hx: x,
            hy: y,
            vx: 0,
            vy: 0,
            warm: x > width * 0.62,
          });
        }
      }
      wake();
    }

    function wake() {
      if (still) paint();
      else if (!frame) frame = requestAnimationFrame(step);
    }

    function move(event: PointerEvent) {
      if (!canvas || still) return;
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      wake();
    }

    function leave() {
      pointer.x = -999;
      pointer.y = -999;
      wake();
    }

    const resize = new ResizeObserver(build);
    resize.observe(canvas);
    const theme = new MutationObserver(() => {
      colours();
      wake();
      paint();
    });
    theme.observe(document.documentElement, { attributes: true });
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      theme.disconnect();
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerleave', leave);
    };
  }, [text, gap, still]);

  return (
    <div className={cn('h-40 w-full text-foreground', className)} {...props}>
      <span className="sr-only">{text}</span>
      <canvas ref={ref} className="size-full touch-pan-y" />
    </div>
  );
}
