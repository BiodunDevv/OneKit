'use client';

import { useReducedMotion } from 'motion/react';
import { type ComponentProps, useEffect, useRef } from 'react';
import type { Vector4 } from 'three';
import { type StageBuild, useThreeStage } from '@/registry/lib/three-stage';
import { cn } from '@/registry/lib/utils';

export const TRAIL = 14;

const vertex = `
varying vec2 at;
void main(){
 at=uv;
 gl_Position=vec4(position.xy,0.,1.);
}`;

const library = `
precision highp float;
varying vec2 at;
uniform vec2 size;
uniform vec2 pointer;
uniform float near;
uniform float time;
uniform float dark;
uniform float dots;
uniform vec3 page;
uniform vec3 ink;
uniform vec3 tones[5];
uniform vec4 values;
uniform vec4 trail[${TRAIL}];
uniform sampler2D mark;
float hash(vec2 p){
 vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));
 h+=dot(h,h.yzx+33.33);
 return fract((h.x+h.y)*h.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
vec4 paint(vec2 uv);
void main(){
 vec4 c=paint(at);
 gl_FragColor=vec4(c.rgb*c.a,c.a);
}
`;

export interface ShaderPanelProps extends ComponentProps<'div'> {
  fragment: string;
  tones: readonly string[];
  values?: readonly [number?, number?, number?, number?];
  speed?: number;
  moving?: boolean;
  settle?: number;
  draw?: (context: CanvasRenderingContext2D, width: number, height: number, font: string) => void;
  drawKey?: string;
}

export function ShaderPanel({
  fragment,
  tones,
  values = [],
  speed = 1,
  moving = true,
  settle = 0,
  draw,
  drawKey = '',
  className,
  ...props
}: ShaderPanelProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion() ?? false;
  const latest = useRef({ values, speed });
  latest.current = { values, speed };

  const build: StageBuild = (view) => {
    const { kit, pointer, host } = view;
    const scene = new kit.Scene();
    const camera = new kit.Camera();
    const paper = document.createElement('canvas');
    paper.width = 2;
    paper.height = 2;
    const picture = new kit.CanvasTexture(paper);
    picture.minFilter = kit.LinearFilter;
    picture.generateMipmaps = false;
    const trail: Vector4[] = Array.from({ length: TRAIL }, () => new kit.Vector4(0, 0, 9, 0));
    const uniforms = {
      size: { value: new kit.Vector2(1, 1) },
      pointer: { value: new kit.Vector2(0, 0) },
      near: { value: 0 },
      time: { value: 0 },
      dark: { value: 0 },
      dots: { value: 1 },
      page: { value: new kit.Color() },
      ink: { value: new kit.Color() },
      tones: { value: Array.from({ length: 5 }, () => new kit.Color()) },
      values: { value: new kit.Vector4() },
      trail: { value: trail },
      mark: { value: picture },
    };
    scene.add(
      Object.assign(
        new kit.Mesh(
          new kit.PlaneGeometry(2, 2),
          new kit.ShaderMaterial({
            uniforms,
            vertexShader: vertex,
            fragmentShader: library + fragment,
            transparent: true,
            premultipliedAlpha: true,
            depthTest: false,
            depthWrite: false,
          }),
        ),
        { frustumCulled: false },
      ),
    );
    const paint = () => {
      uniforms.page.value.copy(view.colour('--background')).convertLinearToSRGB();
      uniforms.ink.value.copy(view.colour('--foreground')).convertLinearToSRGB();
      const { r, g, b } = uniforms.page.value;
      uniforms.dark.value = r * 0.3 + g * 0.6 + b * 0.1 < 0.5 ? 1 : 0;
      uniforms.tones.value.forEach((tone, index) => {
        tone.copy(view.colour(tones[index % tones.length] ?? '--primary')).convertLinearToSRGB();
      });
    };
    let gone = false;
    const write = () => {
      if (gone || !draw) return;
      const ratio = Math.min(1, 900 / Math.max(1, uniforms.size.value.x));
      paper.width = Math.max(2, Math.round(uniforms.size.value.x * ratio));
      paper.height = Math.max(2, Math.round(uniforms.size.value.y * ratio));
      const context = paper.getContext('2d', { willReadFrequently: true });
      if (!context) return;
      context.fillStyle = 'black';
      context.fillRect(0, 0, paper.width, paper.height);
      draw(context, paper.width, paper.height, getComputedStyle(host).fontFamily);
      picture.dispose();
      picture.needsUpdate = true;
      view.wake();
    };
    if (draw) void document.fonts?.ready.then(write);
    paint();
    let drawn = 0;
    let last = { x: 9, y: 9 };
    let next = 0;
    return {
      scene,
      camera,
      paint,
      resize(width, height) {
        uniforms.size.value.set(width, height);
        uniforms.dots.value = Math.min(2, window.devicePixelRatio || 1);
        write();
      },
      frame(delta) {
        const { values: now, speed: rate } = latest.current;
        uniforms.values.value.set(now[0] ?? 0, now[1] ?? 0, now[2] ?? 0, now[3] ?? 0);
        if (view.still) {
          uniforms.time.value = settle || 6;
          return false;
        }
        drawn += delta * rate;
        uniforms.time.value = drawn;
        const pull = 1 - Math.exp(-delta * 3.5);
        const spot = uniforms.pointer.value;
        const to = pointer.inside ? pointer : { x: 0, y: 0 };
        spot.x += (to.x - spot.x) * pull;
        spot.y += (to.y - spot.y) * pull;
        uniforms.near.value += ((pointer.inside ? 1 : 0) - uniforms.near.value) * pull;
        for (const point of trail) point.z += delta;
        if (pointer.inside && Math.hypot(pointer.x - last.x, pointer.y - last.y) > 0.06) {
          last = { x: pointer.x, y: pointer.y };
          trail[next]?.set(pointer.x, pointer.y, 0, 1);
          next = (next + 1) % TRAIL;
        }
        const shifting =
          Math.abs(to.x - spot.x) + Math.abs(to.y - spot.y) > 0.002 ||
          trail.some((point) => point.w > 0 && point.z < 5);
        return moving || shifting || drawn < settle;
      },
      dispose() {
        gone = true;
        picture.dispose();
      },
    };
  };
  const { state, wake } = useThreeStage(canvas, build, {
    still,
    version: JSON.stringify([fragment, tones, moving, settle, drawKey]),
  });
  const seen = values.join();
  // biome-ignore lint/correctness/useExhaustiveDependencies: New values need a new drawing.
  useEffect(wake, [wake, seen]);

  return (
    <div
      aria-hidden="true"
      data-state={state}
      className={cn(
        'transition-opacity duration-700 data-[state=waiting]:opacity-0 motion-reduce:transition-none',
        className,
      )}
      {...props}
    >
      <canvas ref={canvas} className="block size-full" />
    </div>
  );
}
