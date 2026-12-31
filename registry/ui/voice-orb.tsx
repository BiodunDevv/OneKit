'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/registry/lib/utils';

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 size;
uniform float time;
uniform float activity;
uniform vec3 base;
uniform vec3 light;
uniform vec3 dark;
out vec4 pixel;
float hash(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x),
                 mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x),
                 mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) {
  return noise(p) * 0.57 + noise(p * 2.03 + 7.2) * 0.28 + noise(p * 4.07 + 3.1) * 0.15;
}
void main() {
  vec2 p = (gl_FragCoord.xy * 2.0 - size) / min(size.x, size.y);
  float t = time * 0.38;
  float angle = atan(p.y, p.x);
  float breath = sin(time * 1.4) * 0.008;
  float ripple = sin(angle * 3.0 + t * 2.1) * 0.55
               + sin(angle * 5.0 - t * 1.7) * 0.30
               + sin(angle * 2.0 + t) * 0.15;
  p /= 0.91 + breath + activity * 0.025 + ripple * (0.004 + activity * 0.024);
  float r2 = dot(p, p);
  float aa = 3.0 / min(size.x, size.y);
  float alpha = 1.0 - smoothstep(1.0 - aa, 1.0, r2);
  vec3 normal = vec3(p, sqrt(max(0.0, 1.0 - r2)));
  vec3 flow = vec3(normal.xy * 1.65, normal.z * 1.4);
  flow.xy += vec2(sin(normal.y * 2.6 + t), cos(normal.x * 2.3 - t * 0.8)) * (0.25 + activity * 0.22);
  vec3 warp = vec3(noise(flow + vec3(0.0, t, t * 0.3)),
                   noise(flow + vec3(4.7, -t * 0.7, t)),
                   noise(flow + vec3(t * 0.5, 9.2, -t))) - 0.5;
  float pigment = fbm(flow + warp * 1.4 + vec3(t * 0.3, -t * 0.2, t * 0.4));
  float fold = normal.x * 0.50 + normal.y * 0.32 + sin(normal.y * 2.6 - t) * 0.30 + (pigment - 0.5) * 0.65;
  vec3 color = mix(dark, base, smoothstep(-0.30, 0.42, fold));
  color = mix(color, light, smoothstep(0.40, 0.82, pigment) * 0.34);
  color *= 0.64 + 0.46 * max(0.0, dot(normal, normalize(vec3(-0.4, 0.65, 1.0))));
  float shine = exp(-pow((fold + 0.06) * 8.0, 2.0)) * pow(normal.z, 0.65);
  float inner = exp(-pow((fold - 0.28) * 4.0, 2.0)) * normal.z;
  color = mix(color, light, inner * (0.18 + activity * 0.16));
  color = mix(color, mix(light, vec3(1.0), 0.55), shine * 0.78);
  color += pow(max(0.0, dot(normal, normalize(vec3(-0.45, 0.55, 1.0)))), 24.0) * 0.16;
  float rim = pow(1.0 - normal.z, 3.0);
  color = mix(color, light, rim * (0.36 + 0.25 * max(0.0, -normal.x)));
  color += (hash(vec3(gl_FragCoord.xy, 1.0)) - 0.5) * 0.032;
  pixel = vec4(clamp(color, 0.0, 1.0) * alpha, alpha);
}`;

const VERTEX = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

type Rgb = [number, number, number];
type Paint = (time: number, activity: number) => void;

const { sin, cos, exp, max, min, sqrt, floor, atan2 } = Math;
const part = (x: number) => x - floor(x);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const ramp = (from: number, to: number, x: number) => {
  const k = min(1, max(0, (x - from) / (to - from)));
  return k * k * (3 - 2 * k);
};
const hash = (x: number, y: number, z: number) => {
  const a = part(x * 0.1031);
  const b = part(y * 0.1031);
  const c = part(z * 0.1031);
  const d = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33);
  return part((a + b + 2 * d) * (c + d));
};
const noise = (x: number, y: number, z: number) => {
  const [i, j, k] = [floor(x), floor(y), floor(z)];
  const [u, v, w] = [ramp(0, 1, x - i), ramp(0, 1, y - j), ramp(0, 1, z - k)];
  const row = (b: number, c: number) => mix(hash(i, b, c), hash(i + 1, b, c), u);
  return mix(mix(row(j, k), row(j + 1, k), v), mix(row(j, k + 1), row(j + 1, k + 1), v), w);
};

const SMALL = 88;

/** The same orb worked out on the processor, for a browser without WebGL. */
function paintPlain(node: HTMLCanvasElement, colours: () => [Rgb, Rgb, Rgb]): Paint | null {
  const context = node.getContext('2d');
  if (!context) return null;
  node.width = SMALL;
  node.height = SMALL;
  const image = context.createImageData(SMALL, SMALL);
  let drawn = -1;
  return (time, activity) => {
    if (drawn >= 0 && time > drawn && time - drawn < 0.03) return;
    drawn = time;
    const [base, light, dark] = colours();
    const t = time * 0.38;
    const breath = 0.91 + sin(time * 1.4) * 0.008 + activity * 0.025;
    const swirl = 0.25 + activity * 0.22;
    for (let row = 0; row < SMALL; row++) {
      for (let column = 0; column < SMALL; column++) {
        const at = (row * SMALL + column) * 4;
        let x = ((column + 0.5) * 2) / SMALL - 1;
        let y = 1 - ((row + 0.5) * 2) / SMALL;
        const angle = atan2(y, x);
        const ripple =
          sin(angle * 3 + t * 2.1) * 0.55 +
          sin(angle * 5 - t * 1.7) * 0.3 +
          sin(angle * 2 + t) * 0.15;
        const grow = breath + ripple * (0.004 + activity * 0.024);
        x /= grow;
        y /= grow;
        const r2 = x * x + y * y;
        const alpha = 1 - ramp(1 - 3 / SMALL, 1, r2);
        image.data[at + 3] = alpha * 255;
        if (!alpha) continue;
        const z = sqrt(max(0, 1 - r2));
        const fx = x * 1.65 + sin(y * 2.6 + t) * swirl;
        const fy = y * 1.65 + cos(x * 2.3 - t * 0.8) * swirl;
        const fz = z * 1.4;
        const px = fx + (noise(fx, fy + t, fz + t * 0.3) - 0.5) * 1.4 + t * 0.3;
        const py = fy + (noise(fx + 4.7, fy - t * 0.7, fz + t) - 0.5) * 1.4 - t * 0.2;
        const pz = fz + (noise(fx + t * 0.5, fy + 9.2, fz - t) - 0.5) * 1.4 + t * 0.4;
        const pigment =
          noise(px, py, pz) * 0.57 +
          noise(px * 2.03 + 7.2, py * 2.03 + 7.2, pz * 2.03 + 7.2) * 0.28 +
          noise(px * 4.07 + 3.1, py * 4.07 + 3.1, pz * 4.07 + 3.1) * 0.15;
        const fold = x * 0.5 + y * 0.32 + sin(y * 2.6 - t) * 0.3 + (pigment - 0.5) * 0.65;
        const body = ramp(-0.3, 0.42, fold);
        const vein = ramp(0.4, 0.82, pigment) * 0.34;
        const lit = 0.64 + 0.46 * max(0, (-0.4 * x + 0.65 * y + z) / 1.258);
        const shine = exp(-(((fold + 0.06) * 8) ** 2)) * z ** 0.65 * 0.78;
        const inner = exp(-(((fold - 0.28) * 4) ** 2)) * z * (0.18 + activity * 0.16);
        const gleam = max(0, (-0.45 * x + 0.55 * y + z) / 1.2268) ** 24 * 0.16;
        const rim = (1 - z) ** 3 * (0.36 + 0.25 * max(0, -x));
        for (let c = 0; c < 3; c++) {
          const glow = light[c] ?? 0;
          let value = mix(mix(dark[c] ?? 0, base[c] ?? 0, body), glow, vein) * lit;
          value = mix(value, glow, inner);
          value = mix(value, mix(glow, 1, 0.55), shine) + gleam;
          image.data[at + c] = mix(value, glow, rim) * 255;
        }
      }
    }
    context.putImageData(image, 0, 0);
  };
}

/** The orb drawn by the graphics chip. Null when the browser will not allow it. */
function paintFast(
  node: HTMLCanvasElement,
  pixels: number,
  colours: () => [Rgb, Rgb, Rgb],
): { paint: Paint; free: () => void } | null {
  const gl = node.getContext('webgl2', { antialias: false, powerPreference: 'low-power' });
  const program = gl?.createProgram();
  if (!gl || !program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  // biome-ignore lint/correctness/useHookAtTopLevel: WebGL useProgram, not a React hook.
  gl.useProgram(program);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const [size, time, activity, base, light, dark] = [
    at('size'),
    at('time'),
    at('activity'),
    at('base'),
    at('light'),
    at('dark'),
  ];
  node.width = pixels;
  node.height = pixels;
  gl.viewport(0, 0, pixels, pixels);
  gl.uniform2f(size, pixels, pixels);
  return {
    paint: (now, level) => {
      const [body, glow, shade] = colours();
      gl.uniform3f(base, ...body);
      gl.uniform3f(light, ...glow);
      gl.uniform3f(dark, ...shade);
      gl.uniform1f(time, now);
      gl.uniform1f(activity, level);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    free: () => {
      gl.deleteProgram(program);
      // A browser only allows a few of these, so give it back once the orb is gone.
      queueMicrotask(() => {
        if (!node.isConnected) gl.getExtension('WEBGL_lose_context')?.loseContext();
      });
    },
  };
}

const DEFAULT_COLORS = ['var(--ember-via)', 'var(--ember-to)', 'var(--ember-from)'] as const;

export interface VoiceOrbProps {
  /** How loud it is, from 0 to 1. */
  activity?: number;
  /** Body, highlight and shadow. Any CSS colour. */
  colors?: readonly [string, string, string];
  active?: boolean;
  speed?: number;
  size?: number;
  onPress?: () => void;
  /** Names the orb. Needed when it can be pressed. */
  label?: string;
  className?: string;
}

const clamp = (value: number) => (Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0);

export function VoiceOrb({
  activity = 0,
  colors = DEFAULT_COLORS,
  active = true,
  speed = 1,
  size = 256,
  onPress,
  label,
  className,
}: VoiceOrbProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLSpanElement>(null);
  const settings = useRef({ activity, active, speed });
  const wake = useRef<() => void>(undefined);
  const [plain, setPlain] = useState(false);
  const [base, light, dark] = colors;

  useEffect(() => {
    settings.current = { activity, active, speed };
    wake.current?.();
  }, [activity, active, speed]);

  useEffect(() => {
    const node = canvas.current;
    const host = wrap.current;
    if (!node || !host) return;
    const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const read = (value: string): Rgb => {
      if (!probe) return [0.5, 0.5, 0.5];
      host.style.color = value;
      probe.fillStyle = getComputedStyle(host).color;
      host.style.color = '';
      probe.fillRect(0, 0, 1, 1);
      const [r = 0, g = 0, b = 0] = probe.getImageData(0, 0, 1, 1).data;
      return [r / 255, g / 255, b / 255];
    };
    const readAll = (): [Rgb, Rgb, Rgb] => [read(base), read(light), read(dark)];
    let tones = readAll();

    const pixels = Math.round(size * Math.min(window.devicePixelRatio, 2));
    const fast = plain ? null : paintFast(node, pixels, () => tones);
    if (!plain && !fast) return setPlain(true);
    const paint = fast ? fast.paint : paintPlain(node, () => tones);
    if (!paint) return;
    const onLost = () => setPlain(true);
    node.addEventListener('webglcontextlost', onLost);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;
    let time = 0;
    let level = 0;
    let visible = false;
    const draw = () => {
      paint(time, level);
      host.style.transform = `translateY(${-level * 2}px) scale(${1 + level * 0.04}, ${1 - level * 0.018})`;
    };
    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      level += (clamp(settings.current.activity) - level) * Math.min(1, dt * 9);
      time += dt * Math.max(0, settings.current.speed) * (1 + level * 0.6);
      draw();
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      const moving = settings.current.active && !still.matches;
      if (!moving) level = 0;
      draw();
      if (moving && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    wake.current = sync;

    const seen = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      sync();
    });
    const theme = new MutationObserver(() => {
      tones = readAll();
      sync();
    });
    seen.observe(node);
    theme.observe(document.documentElement, {
      attributeFilter: ['class', 'style', 'data-palette', 'data-surface', 'data-preset'],
    });
    still.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancelAnimationFrame(frame);
      wake.current = undefined;
      seen.disconnect();
      theme.disconnect();
      still.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      node.removeEventListener('webglcontextlost', onLost);
      fast?.free();
    };
  }, [base, light, dark, size, plain]);

  const orb = (
    <span ref={wrap} className="block" style={{ width: size, height: size }}>
      <canvas key={plain ? 'plain' : 'fast'} ref={canvas} className="block size-full" />
    </span>
  );

  if (onPress) {
    return (
      <button
        type="button"
        aria-label={label ?? 'Voice orb'}
        onClick={onPress}
        className={cn(
          'block rounded-full outline-none transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100',
          className,
        )}
      >
        {orb}
      </button>
    );
  }
  return (
    <span
      className={cn('block', className)}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {orb}
    </span>
  );
}
