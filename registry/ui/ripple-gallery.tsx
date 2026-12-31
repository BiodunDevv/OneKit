'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import {
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type PointerEvent,
  useRef,
  useState,
} from 'react';
import type { Texture } from 'three';
import { type StageBuild, useThreeStage } from '@/registry/lib/three-stage';
import { cn } from '@/registry/lib/utils';

export interface RippleSlide {
  src: string;
  alt: string;
  title?: string;
  about?: string;
}

export interface RippleGalleryProps extends Omit<ComponentPropsWithRef<'section'>, 'children'> {
  slides: RippleSlide[];
  label?: string;
  duration?: number;
  strength?: number;
  onSlideChange?: (index: number) => void;
}

const vertex = `
varying vec2 at;
void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`;

const fragment = `
uniform sampler2D before;
uniform sampler2D after;
uniform vec2 beforeFit;
uniform vec2 afterFit;
uniform vec2 origin;
uniform float ratio;
uniform float reach;
uniform float force;
varying vec2 at;
void main(){
 vec2 p=(at-origin)*vec2(ratio,1.);
 float d=length(p);
 float behind=reach-d;
 float wave=0.;
 if(behind>0.)wave=sin(behind*24.)*exp(-behind*6.5);
 vec2 push=d>.0001?p/d*wave*.045*force/vec2(ratio,1.):vec2(0.);
 vec2 uv=clamp(at+push,0.,1.);
 vec4 a=texture2D(before,(uv-.5)*beforeFit+.5);
 vec4 b=texture2D(after,(uv-.5)*afterFit+.5);
 vec4 c=mix(a,b,smoothstep(0.,.07,behind));
 gl_FragColor=vec4(c.rgb*(1.+abs(wave)*.35*force),1.);
}`;

const round =
  'grid size-10 place-items-center rounded-full border bg-card text-card-foreground outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring active:scale-95 motion-reduce:transform-none [&_svg]:size-5';

export function RippleGallery({
  slides,
  label = 'Pictures',
  duration = 1.1,
  strength = 1,
  onSlideChange,
  className,
  ...props
}: RippleGalleryProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = Boolean(useReducedMotion());
  const [shown, setShown] = useState(0);
  const [asked, setAsked] = useState(0);
  const target = useRef(0);
  const run = useRef<((from: number, to: number, x: number, y: number) => boolean) | null>(null);
  const press = useRef<{ x: number; y: number } | null>(null);
  const total = slides.length;

  const build: StageBuild = (view) => {
    const { kit, renderer } = view;
    const scene = new kit.Scene();
    const camera = new kit.Camera();
    const blank = new kit.Texture();
    const uniforms = {
      before: { value: blank as Texture },
      after: { value: blank as Texture },
      beforeFit: { value: new kit.Vector2(1, 1) },
      afterFit: { value: new kit.Vector2(1, 1) },
      origin: { value: new kit.Vector2(0.5, 0.5) },
      ratio: { value: 1 },
      reach: { value: 0 },
      force: { value: strength },
    };
    const mesh = new kit.Mesh(
      new kit.PlaneGeometry(2, 2),
      new kit.ShaderMaterial({
        uniforms,
        vertexShader: vertex,
        fragmentShader: fragment,
        depthTest: false,
      }),
    );
    mesh.frustumCulled = false;
    mesh.visible = false;
    scene.add(mesh);
    const pictures = new Map<number, Texture>();
    const waiting = new Set<number>();
    let gone = false;
    const load = async (index: number) => {
      const slide = slides[index];
      if (!slide || waiting.has(index)) return;
      waiting.add(index);
      try {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.src = slide.src;
        await image.decode();
        if (gone) return;
        const texture = new kit.Texture(image);
        texture.generateMipmaps = false;
        texture.minFilter = kit.LinearFilter;
        texture.needsUpdate = true;
        renderer.initTexture(texture);
        pictures.set(index, texture);
      } catch {}
    };
    const around = (index: number) => {
      for (const next of [index, index + 1, index - 1]) load((next + total) % total);
    };
    const fit = (texture: Texture, into: { set: (x: number, y: number) => unknown }) => {
      const image = texture.image as HTMLImageElement;
      const shape = image.naturalWidth / image.naturalHeight;
      const { ratio } = uniforms;
      into.set(Math.min(1, ratio.value / shape), Math.min(1, shape / ratio.value));
    };
    let time = -1;
    let to = 0;
    let far = 1;
    let queued: number | null = null;
    const begin = (from: number, next: number, x: number, y: number) => {
      const a = pictures.get(from);
      const b = pictures.get(next);
      if (!a || !b) {
        load(next);
        return false;
      }
      uniforms.before.value = a;
      uniforms.after.value = b;
      fit(a, uniforms.beforeFit.value);
      fit(b, uniforms.afterFit.value);
      uniforms.origin.value.set(x, y);
      far = Math.hypot(Math.max(x, 1 - x) * uniforms.ratio.value, Math.max(y, 1 - y)) + 0.35;
      to = next;
      time = 0;
      mesh.visible = true;
      view.wake();
      return true;
    };
    run.current = (from, next, x, y) => {
      if (view.still) return false;
      if (time >= 0) {
        queued = next;
        return true;
      }
      return begin(from, next, x, y);
    };
    around(target.current);

    return {
      scene,
      camera,
      resize(width, height) {
        uniforms.ratio.value = width / height;
      },
      frame(delta) {
        if (time < 0) {
          mesh.visible = false;
          return false;
        }
        if (time === 0) setShown(to);
        time += delta / duration;
        const t = Math.min(1, time);
        uniforms.reach.value = far * (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
        if (t < 1) return true;
        time = -1;
        around(to);
        if (queued !== null && queued !== to) {
          const next = queued;
          queued = null;
          if (!begin(to, next, 0.5, 0.5)) setShown(next);
        }
        queued = null;
        view.wake();
        return true;
      },
      dispose() {
        gone = true;
        run.current = null;
        blank.dispose();
        for (const texture of pictures.values()) texture.dispose();
      },
    };
  };

  useThreeStage(canvas, build, {
    still,
    version: `${duration} ${strength} ${slides.map((slide) => slide.src).join(' ')}`,
  });

  const go = (index: number, x = 0.5, y = 0.5) => {
    const next = (index + total) % total;
    if (next === target.current) return;
    const from = target.current;
    target.current = next;
    setAsked(next);
    onSlideChange?.(next);
    if (!run.current?.(from, next, x, y)) setShown(next);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    go(target.current + (event.key === 'ArrowRight' ? 1 : -1));
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const from = press.current;
    press.current = null;
    if (!from) return;
    const x = event.clientX - from.x;
    const box = event.currentTarget.getBoundingClientRect();
    const spot = [
      (event.clientX - box.left) / box.width,
      1 - (event.clientY - box.top) / box.height,
    ] as const;
    if (Math.abs(x) > 40) go(target.current + (x < 0 ? 1 : -1), ...spot);
    else if (Math.hypot(x, event.clientY - from.y) < 8) go(target.current + 1, ...spot);
  };

  const words = slides[asked];
  if (!total) return null;
  return (
    // biome-ignore lint/a11y/noNoninteractiveElementInteractions: The buttons inside take the arrow keys too.
    <section
      data-slot="ripple-gallery"
      aria-roledescription="carousel"
      aria-label={label}
      {...props}
      onKeyDown={onKeyDown}
      className={cn('w-full max-w-3xl', className)}
    >
      <div
        onPointerDown={(event) => {
          press.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          press.current = null;
        }}
        className="relative aspect-3/2 cursor-pointer touch-pan-y select-none overflow-hidden rounded-3xl bg-muted"
      >
        {slides.map((slide, index) => (
          // biome-ignore lint/performance/noImgElement: The kit works without Next.js.
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            draggable={false}
            aria-hidden={index !== shown}
            className={cn(
              'absolute inset-0 size-full object-cover',
              index !== shown && 'opacity-0',
            )}
          />
        ))}
        <canvas ref={canvas} className="pointer-events-none absolute inset-0 size-full" />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div aria-live="polite" className="min-w-0">
          <p className="font-semibold">{words?.title ?? words?.alt}</p>
          <p className="text-muted-foreground text-sm">
            {words?.about ?? `${asked + 1} of ${total}`}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            className={round}
            aria-label="Previous picture"
            onClick={() => go(target.current - 1)}
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className={round}
            aria-label="Next picture"
            onClick={() => go(target.current + 1)}
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
