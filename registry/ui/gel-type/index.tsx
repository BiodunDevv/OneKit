'use client';

import { useReducedMotion } from 'motion/react';
import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  useEffect,
  useId,
  useMemo,
  useRef,
} from 'react';
import { useMessages } from '@/registry/lib/messages';
import { watchTheme } from '@/registry/lib/theme-watch';
import { cn } from '@/registry/lib/utils';
import { HEIGHT, makeWord, type Point, RADIUS, samplePath, segmentDistance } from './glyphs';
import { createMaterial, type RGB } from './material';
import {
  advanceBody,
  connectPath,
  type GelBody,
  poke,
  prepareContacts,
  pressNeighbors,
  REST,
  resetBody,
} from './motion';

export const gelTypeColors = [
  'var(--primary)',
  'var(--warning)',
  'var(--info)',
  'var(--success)',
] as const;
export const gelTypeMessages = { bounce: 'Bounce {text}' };
const REST_LIGHT: Point = { x: 0.53, y: 0.85 };

export interface GelTypeProps {
  className?: string;
  labels?: Partial<typeof gelTypeMessages>;
  elasticity?: number;
  colors?: readonly string[];
  style?: CSSProperties;
  text: string;
  thickness?: number;
  transparency?: number;
}

type GelTypeElementProps = GelTypeProps &
  Omit<ComponentPropsWithoutRef<'div'>, keyof GelTypeProps | 'children'>;

interface Grab {
  from: Point;
  id: number;
  layer: GelBody;
  previous: Point;
  speed: Point;
  time: number;
}

function colorReader() {
  const swatch = document.createElement('canvas');
  swatch.width = 1;
  swatch.height = 1;
  const ctx = swatch.getContext('2d', { willReadFrequently: true });
  return (css: string): RGB | undefined => {
    if (!ctx) {
      return;
    }
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = 'transparent';
    ctx.fillStyle = css;
    ctx.fillRect(0, 0, 1, 1);
    const [r = 0, g = 0, b = 0, a] = ctx.getImageData(0, 0, 1, 1).data;
    return a === 255 ? [r / 255, g / 255, b / 255] : undefined;
  };
}

function readPaper(element: HTMLElement, read: ReturnType<typeof colorReader>): RGB {
  for (let node: HTMLElement | null = element; node; node = node.parentElement) {
    const color = read(getComputedStyle(node).backgroundColor);
    if (color) {
      return color;
    }
  }
  const paper = element.querySelector('[data-gel-paper]');
  return (paper && read(getComputedStyle(paper).color)) || [1, 1, 1];
}

function allowMotion(canvas: HTMLCanvasElement) {
  return !(window.matchMedia('(prefers-reduced-motion: reduce)').matches || canvas.hidden);
}

function installGestures({
  canvas,
  elasticity,
  reduced,
  root,
  thickness,
  transparency,
  width,
}: {
  canvas: HTMLCanvasElement;
  elasticity: number;
  reduced: boolean | null;
  root: HTMLDivElement;
  thickness: number;
  transparency: number;
  width: number;
}) {
  let material = createMaterial(canvas);
  if (!material) return;
  const readColor = colorReader();
  const readPalette = () => {
    const fallback = readColor(getComputedStyle(root).color) ?? [0, 0, 0];
    return Array.from(
      root.querySelectorAll('[data-gel-tint]'),
      (swatch) => readColor(getComputedStyle(swatch).stopColor) ?? fallback,
    );
  };
  const colors = readPalette();
  const layers: GelBody[] = Array.from(
    root.querySelectorAll<SVGPathElement>('[data-glyph]'),
    (path, i) => {
      const geometry = samplePath(path);
      return {
        ...geometry,
        anchor: REST,
        neighbors: connectPath(geometry.segments, geometry.count),
        pose: geometry.segments.slice(),
        pull: REST,
        revision: 0,
        speed: new Float32Array(geometry.segments.length),
        target: REST,
        tint: colors[i % colors.length]!,
      };
    },
  );
  const active = new Set<GelBody>();
  const contacts = prepareContacts(layers, 2 * RADIUS * thickness);
  let frame = 0;
  let lastFrame = 0;
  let grab: Grab | undefined;
  let hover: GelBody | undefined;
  let light = REST_LIGHT;
  let targetLight = REST_LIGHT;
  let paper = readPaper(root, readColor);

  const draw = () => {
    if (material && layers.length) {
      canvas.hidden = !material.draw(layers, width, thickness, light, paper, transparency);
    }
  };

  function update(now: number) {
    frame = 0;
    const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 1 / 60;
    pressNeighbors(contacts, active, grab?.layer, Math.min(dt, 1 / 60));
    for (const layer of active) {
      const held = grab?.layer === layer;
      if (!advanceBody(layer, dt, elasticity, held)) {
        active.delete(layer);
      }
    }
    const lightActive = Math.hypot(targetLight.x - light.x, targetLight.y - light.y) > 0.003;
    const ease = 1 - Math.exp(-14 * dt);
    light = lightActive
      ? {
          x: light.x + (targetLight.x - light.x) * ease,
          y: light.y + (targetLight.y - light.y) * ease,
        }
      : targetLight;
    draw();
    lastFrame = 0;
    if (active.size || lightActive) {
      lastFrame = now;
      queue();
    }
  }

  function queue() {
    if (!frame) {
      frame = requestAnimationFrame(update);
    }
  }

  const kick = (layer: GelBody, impulse: Point) => {
    poke(layer, impulse);
    active.add(layer);
    queue();
  };

  const size = () => {
    const bounds = canvas.parentElement?.getBoundingClientRect();
    if (!bounds) {
      return;
    }
    const ratio = Math.min(window.devicePixelRatio || 1, 1.65, 1100 / Math.max(1, bounds.width));
    canvas.width = Math.max(1, Math.round(bounds.width * ratio));
    canvas.height = Math.max(1, Math.round(bounds.height * ratio));
    draw();
  };

  const point = (event: PointerEvent): Point => {
    const bounds = root.getBoundingClientRect();
    return {
      x: (width * (event.clientX - bounds.left)) / bounds.width,
      y: (HEIGHT * (event.clientY - bounds.top)) / bounds.height,
    };
  };

  const hit = ({ x, y }: Point) => {
    for (let i = layers.length - 1; i >= 0; i--) {
      const layer = layers[i]!;
      if (segmentDistance(x, y, layer.pose, layer.count) <= RADIUS * thickness + 3) {
        return layer;
      }
    }
  };

  const reset = (fling = false, time = 0) => {
    if (grab) {
      const { id, layer, speed, time: movedAt } = grab;
      grab = undefined;
      layer.target = REST;
      const impulse = fling ? Math.exp(-Math.max(0, time - movedAt) / 51) * 0.27 : 0;
      const cap = Math.min(1, 215 / Math.max(1, Math.hypot(speed.x, speed.y) * impulse));
      kick(layer, { x: speed.x * impulse * cap, y: speed.y * impulse * cap });
      targetLight = REST_LIGHT;
      if (root.hasPointerCapture(id)) {
        root.releasePointerCapture(id);
      }
    }
    delete root.dataset.dragging;
  };

  const down = (event: PointerEvent) => {
    if (reduced || !allowMotion(canvas) || grab || event.button !== 0) {
      return;
    }
    const p = point(event);
    const layer = hit(p);
    if (!layer) {
      return;
    }
    layer.anchor = p;
    layer.target = REST;
    grab = {
      from: p,
      id: event.pointerId,
      layer,
      previous: p,
      speed: REST,
      time: event.timeStamp,
    };
    root.setPointerCapture(event.pointerId);
    root.dataset.dragging = 'true';
    queue();
  };

  const move = (event: PointerEvent) => {
    if (reduced || !allowMotion(canvas)) {
      return;
    }
    const p = point(event);
    if (!grab || grab.id === event.pointerId) {
      targetLight = {
        x: REST_LIGHT.x - 0.74 * Math.tanh((p.x - width * 0.51) / (width * 0.52)),
        y: REST_LIGHT.y - 0.54 * Math.tanh((p.y - HEIGHT * 0.48) / (HEIGHT * 0.58)),
      };
      queue();
    }
    if (grab?.id === event.pointerId) {
      const dx = p.x - grab.from.x;
      const dy = p.y - grab.from.y;
      const distance = Math.hypot(dx, dy);
      const cap = 33 + 11 * elasticity;
      const stretch = distance ? (cap * Math.tanh(distance / cap)) / distance : 0;
      const elapsed = Math.max(1, event.timeStamp - grab.time);
      const filter = 1 - Math.exp(-elapsed / 31);
      grab.speed = {
        x: grab.speed.x + (((p.x - grab.previous.x) * 1000) / elapsed - grab.speed.x) * filter,
        y: grab.speed.y + (((p.y - grab.previous.y) * 1000) / elapsed - grab.speed.y) * filter,
      };
      grab.previous = p;
      grab.time = event.timeStamp;
      grab.layer.target = { x: dx * stretch, y: dy * stretch };
      active.add(grab.layer);
    } else if (
      !grab &&
      event.pointerType === 'mouse' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      const next = hit(p);
      root.dataset.hovering = next ? 'true' : 'false';
      if (next && hover !== next && !active.has(next)) {
        next.anchor = p;
        kick(next, {
          x: Math.max(-62, Math.min(62, event.movementX * 5)),
          y: Math.max(-62, Math.min(62, event.movementY * 5)),
        });
      }
      hover = next;
    }
  };

  const up = (event: PointerEvent) => {
    if (grab?.id === event.pointerId) {
      reset(event.type === 'pointerup', event.timeStamp);
    }
  };

  const leave = () => {
    hover = undefined;
    delete root.dataset.hovering;
    targetLight = REST_LIGHT;
    queue();
  };

  const keyboard = (event: KeyboardEvent) => {
    if (grab && event.key === 'Escape') {
      reset();
    }
  };

  const play = () => {
    if (reduced || !allowMotion(canvas)) {
      return;
    }
    for (const [i, layer] of layers.entries()) {
      const at = Math.floor(layer.count * 0.43) * 4;
      layer.anchor = { x: layer.segments[at]!, y: layer.segments[at + 1]! };
      kick(layer, { x: i % 2 === 0 ? -140 : 140, y: i % 2 === 0 ? 250 : -250 });
    }
  };

  const lost = (event: Event) => {
    event.preventDefault();
    canvas.hidden = true;
    material = null;
    reset();
  };
  const restored = () => {
    material = createMaterial(canvas);
    draw();
  };

  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restored);
  root.addEventListener('pointerdown', down);
  root.addEventListener('pointermove', move);
  root.addEventListener('pointerup', up);
  root.addEventListener('pointercancel', up);
  root.addEventListener('lostpointercapture', up);
  root.addEventListener('pointerleave', leave);
  window.addEventListener('keydown', keyboard);
  const control = root.querySelector('button');
  control?.addEventListener('click', play);
  const observer = new ResizeObserver(size);
  const visibility = new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) {
      queue();
    } else {
      reset();
      for (const layer of layers) {
        resetBody(layer);
      }
      active.clear();
      lastFrame = 0;
      cancelAnimationFrame(frame);
      frame = 0;
    }
  });
  observer.observe(root);
  const unwatch = watchTheme(root, () => {
    paper = readPaper(root, readColor);
    const next = readPalette();
    for (const [i, layer] of layers.entries()) {
      layer.tint = next[i % next.length]!;
    }
    queue();
  });
  visibility.observe(root);
  size();
  return () => {
    observer.disconnect();
    unwatch();
    visibility.disconnect();
    reset();
    cancelAnimationFrame(frame);
    material?.destroy();
    canvas.hidden = true;
    canvas.removeEventListener('webglcontextlost', lost);
    canvas.removeEventListener('webglcontextrestored', restored);
    root.removeEventListener('pointerdown', down);
    root.removeEventListener('pointermove', move);
    root.removeEventListener('pointerup', up);
    root.removeEventListener('pointercancel', up);
    root.removeEventListener('lostpointercapture', up);
    root.removeEventListener('pointerleave', leave);
    window.removeEventListener('keydown', keyboard);
    control?.removeEventListener('click', play);
  };
}

export function GelType({
  className,
  labels,
  elasticity = 0.67,
  colors: palette = gelTypeColors,
  style,
  text,
  thickness = 1,
  transparency = 0.34,
  ...props
}: GelTypeElementProps) {
  const say = useMessages('gelType', gelTypeMessages, labels);
  const word = useMemo(() => makeWord(text), [text]);
  const colors = useMemo(
    () =>
      (palette.length ? palette : gelTypeColors).map((css, slot) => ({
        css,
        slot,
      })),
    [palette],
  );
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const weight = Math.max(0.62, Math.min(1.3, thickness));

  useEffect(() => {
    if (!(canvas.current && root.current && word.glyphs.length && colors.length)) {
      return;
    }
    return installGestures({
      canvas: canvas.current,
      elasticity: Math.max(0, Math.min(1, elasticity)),
      reduced,
      root: root.current,
      thickness: weight,
      transparency: Math.max(0, Math.min(1, transparency)),
      width: word.width,
    });
  }, [colors, elasticity, reduced, transparency, weight, word]);
  if (!word.glyphs.length) {
    return null;
  }

  return (
    <div
      {...props}
      className={cn(
        'relative w-full data-[dragging=true]:cursor-grabbing data-[hovering=true]:cursor-grab motion-safe:[&:has(canvas:not([hidden]))]:touch-none',
        className,
      )}
      data-slot="gel-type"
      ref={root}
      style={{
        aspectRatio: word.width / HEIGHT,
        maxWidth: word.width * 2.4,
        ...style,
      }}
    >
      <span aria-hidden="true" className="hidden text-background" data-gel-paper="" />
      <canvas
        className="pointer-events-none absolute inset-0 z-10 size-full"
        hidden
        inert
        ref={canvas}
      />
      <svg
        aria-label={word.label || undefined}
        className="pointer-events-none absolute inset-0 size-full text-foreground [div:has(>canvas:not([hidden]))>&]:opacity-0"
        role="img"
        viewBox={`0 0 ${word.width} ${HEIGHT}`}
      >
        <defs>
          {colors.map(({ css, slot }, i) => (
            <linearGradient id={`${id}-${i}`} key={slot}>
              <stop data-gel-tint="" stopColor={css} />
            </linearGradient>
          ))}
        </defs>
        {word.glyphs.map(({ key, path, transform, x }, i) => (
          <path
            d={path}
            data-glyph={x}
            fill="none"
            key={key}
            stroke={`url(#${id}-${i % colors.length})`}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2 * RADIUS * weight}
            transform={transform}
          />
        ))}
      </svg>
      {word.label ? (
        <button
          aria-label={say('bounce', { text: word.label })}
          className="pointer-events-none absolute inset-2 hidden rounded-xl focus-visible:outline-2 focus-visible:outline-ring motion-safe:[div:has(>canvas:not([hidden]))>&]:block"
          type="button"
        />
      ) : null}
    </div>
  );
}
