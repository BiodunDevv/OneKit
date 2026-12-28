'use client';

import { MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { places as defaults, land, type Place } from './globe.data';

const shores = land.map((line) => {
  const values = line.split(' ').map(Number);
  return Array.from({ length: values.length / 2 }, (_, i) => [
    values[i * 2] ?? 0,
    values[i * 2 + 1] ?? 0,
  ]);
});

function inside(lon: number, lat: number) {
  return shores.some((shore) => {
    let hit = false;
    for (let i = 0, j = shore.length - 1; i < shore.length; j = i++) {
      const [ax = 0, ay = 0] = shore[i] ?? [];
      const [bx = 0, by = 0] = shore[j] ?? [];
      if (ay > lat !== by > lat && lon < ((bx - ax) * (lat - ay)) / (by - ay) + ax) hit = !hit;
    }
    return hit;
  });
}

const rad = Math.PI / 180;

function dots() {
  const found: { lon: number; lat: number }[] = [];
  for (let lat = -56; lat <= 80; lat += 3) {
    const step = 3 / Math.max(0.25, Math.cos(lat * rad));
    for (let lon = -180; lon < 180; lon += step) {
      if (inside(lon, lat)) found.push({ lon, lat });
    }
  }
  return found;
}

const tilt = 18 * rad;

function project(lon: number, lat: number, turn: number) {
  const a = lon * rad + turn;
  const b = lat * rad;
  const x = Math.cos(b) * Math.sin(a);
  const y = Math.sin(b);
  const z = Math.cos(b) * Math.cos(a);
  return {
    x,
    y: y * Math.cos(tilt) - z * Math.sin(tilt),
    z: y * Math.sin(tilt) + z * Math.cos(tilt),
  };
}

export interface GlobeProps {
  title?: string;
  text?: string;
  places?: Place[];
  className?: string;
}

export function Globe({
  title = 'Close to your people',
  text = 'Pick a city, or drag the globe to look around.',
  places = defaults,
  className,
}: GlobeProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const turn = useRef(0.3);
  const goal = useRef<number | null>(null);
  const drag = useRef<number | null>(null);
  const [picked, setPicked] = useState<string>();
  const chosen = useRef<string | undefined>(undefined);
  chosen.current = picked;

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) return;
    const points = dots();
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = true;

    const draw = () => {
      const size = element.clientWidth;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (element.width !== Math.round(size * ratio)) {
        element.width = Math.round(size * ratio);
        element.height = element.width;
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, size, size);

      if (goal.current !== null) {
        const gap = ((((goal.current - turn.current) % 6.2832) + 9.4248) % 6.2832) - 3.1416;
        turn.current += still.matches ? gap : gap * 0.07;
        if (Math.abs(gap) < 0.002) goal.current = null;
      } else if (drag.current === null && !chosen.current && !still.matches) {
        turn.current += 0.0025;
      }

      const styles = getComputedStyle(element);
      const ink = styles.color;
      const accent = styles.getPropertyValue('--ember-via');
      const radius = size * 0.46;
      const middle = size / 2;

      context.strokeStyle = ink;
      context.globalAlpha = 0.18;
      context.beginPath();
      context.arc(middle, middle, radius, 0, Math.PI * 2);
      context.stroke();

      context.fillStyle = ink;
      for (const point of points) {
        const { x, y, z } = project(point.lon, point.lat, turn.current);
        if (z < 0) continue;
        context.globalAlpha = 0.2 + z * 0.65;
        context.beginPath();
        context.arc(middle + x * radius, middle - y * radius, size / 300 + z * 0.5, 0, Math.PI * 2);
        context.fill();
      }

      context.fillStyle = accent;
      context.strokeStyle = accent;
      for (const place of places) {
        const { x, y, z } = project(place.lon, place.lat, turn.current);
        if (z < 0.05) continue;
        const on = place.id === chosen.current;
        context.globalAlpha = 1;
        context.beginPath();
        context.arc(middle + x * radius, middle - y * radius, on ? 6 : 3.5, 0, Math.PI * 2);
        context.fill();
        if (on) {
          const pulse = still.matches ? 0.5 : (performance.now() / 1200) % 1;
          context.globalAlpha = 1 - pulse;
          context.beginPath();
          context.arc(middle + x * radius, middle - y * radius, 6 + pulse * 18, 0, Math.PI * 2);
          context.stroke();
        }
      }
      if (visible) frame = requestAnimationFrame(draw);
    };

    const watch = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });
    watch.observe(element);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [places]);

  return (
    <section
      className={cn(
        'flex w-full flex-col items-center justify-center gap-4 rounded-3xl border border-border bg-card p-5 text-card-foreground',
        className,
      )}
    >
      <div className="text-center">
        <h2 className="font-semibold text-2xl tracking-tight">{title}</h2>
        <p className="mt-1 text-muted-foreground text-sm">{text}</p>
      </div>
      <canvas
        ref={canvas}
        role="img"
        aria-label="A globe with the listed cities marked"
        onPointerDown={(event) => {
          drag.current = event.clientX;
          goal.current = null;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (drag.current === null) return;
          turn.current += (event.clientX - drag.current) * 0.008;
          drag.current = event.clientX;
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        className="aspect-square w-full max-w-[min(30rem,46vh)] cursor-grab touch-pan-y text-foreground active:cursor-grabbing"
      />
      <ul className="flex max-w-full flex-wrap justify-center gap-1 rounded-3xl border border-border bg-background p-1">
        {places.map((place) => (
          <li key={place.id}>
            <button
              type="button"
              aria-pressed={picked === place.id}
              onClick={() => {
                const next = picked === place.id ? undefined : place.id;
                setPicked(next);
                goal.current = next ? -place.lon * rad : null;
              }}
              className="flex h-8 items-center gap-1.5 rounded-full px-3 font-medium text-muted-foreground text-xs transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {picked === place.id ? <MapPin aria-hidden="true" className="size-3.5" /> : null}
              {place.city}
            </button>
          </li>
        ))}
      </ul>
      <p role="status" className="min-h-4 text-muted-foreground text-xs">
        {places.find((place) => place.id === picked)?.country}
      </p>
    </section>
  );
}
