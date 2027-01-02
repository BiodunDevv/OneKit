'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { type Ink, paint, type SceneName } from './scenes';

const saved = new Map<string, ImageData>();
const slice = 4;

interface Job {
  rows: Generator<undefined, ImageData>;
  done: (image: ImageData) => void;
}

const jobs: Job[] = [];
let busy = 0;

function work() {
  const end = performance.now() + slice;
  busy = 0;
  while (jobs[0] && performance.now() < end) {
    const { rows, done } = jobs[0];
    const step = rows.next();
    if (!step.done) continue;
    jobs.shift();
    done(step.value);
  }
  if (jobs.length) busy = requestAnimationFrame(work);
}

function add(job: Job) {
  jobs.push(job);
  if (!busy) busy = requestAnimationFrame(work);
  return () => {
    const place = jobs.indexOf(job);
    if (place >= 0) jobs.splice(place, 1);
  };
}

export function inkOf(color: string): Ink {
  const pad = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!pad) return [0, 0, 0];
  pad.fillStyle = color;
  pad.fillRect(0, 0, 1, 1);
  const [red = 0, green = 0, blue = 0] = pad.getImageData(0, 0, 1, 1).data;
  return [red, green, blue];
}

export function watchLook(change: () => void) {
  let frame = 0;
  const later = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(change);
  };
  const watch = new MutationObserver(later);
  watch.observe(document.documentElement, { attributes: true });
  return () => {
    cancelAnimationFrame(frame);
    watch.disconnect();
  };
}

export function Scene({
  name,
  wide = 400,
  tall = 480,
  className,
}: {
  name: SceneName;
  wide?: number;
  tall?: number;
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = canvas.current;
    const pen = node?.getContext('2d');
    if (!node || !pen) return;
    let last = '';
    let drop = () => {};
    const draw = () => {
      const style = getComputedStyle(node);
      const ink = inkOf(style.color);
      const paper = inkOf(style.borderTopColor);
      const key = [name, wide, tall, ink, paper].join();
      if (key === last) return;
      last = key;
      const deep = ink.map((band) => Math.round(band * 0.3)) as Ink;
      const light = paper[0] + paper[1] + paper[2] > 380 ? paper : ([235, 238, 242] as Ink);
      drop();
      const ready = saved.get(key);
      if (ready) return pen.putImageData(ready, 0, 0);
      drop = add({
        rows: paint(name, wide, tall, [deep, ink, light]),
        done: (image) => {
          saved.set(key, image);
          pen.putImageData(image, 0, 0);
        },
      });
    };
    let stop = () => {};
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        seen.disconnect();
        draw();
        stop = watchLook(draw);
      },
      { rootMargin: '1400px' },
    );
    seen.observe(node);
    return () => {
      seen.disconnect();
      drop();
      stop();
    };
  }, [name, wide, tall]);

  return (
    // biome-ignore lint/a11y/noAriaHiddenOnFocusable: a canvas without a tab stop cannot take focus
    <canvas
      ref={canvas}
      width={wide}
      height={tall}
      aria-hidden="true"
      className={cn('block size-full border-card bg-primary object-cover text-primary', className)}
    />
  );
}
