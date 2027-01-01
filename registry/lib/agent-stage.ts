'use client';

import { useReducedMotion } from 'motion/react';
import { type ReactNode, type RefObject, useEffect, useRef } from 'react';

declare const process: { env: { NODE_ENV?: string } };

export type AgentFaceState =
  'idle' | 'listening' | 'thinking' | 'searching' | 'creating' | 'speaking';

export type AgentFaceProps = {
  state?: AgentFaceState;

  level?: number | RefObject<number | null>;

  size?: number | string;

  interactive?: boolean;
  className?: string;
};

export type StageColors = readonly string[] | { light: readonly string[]; dark: readonly string[] };

export type ShaderBackgroundProps = {
  state?: AgentFaceState;

  level?: number | RefObject<number | null>;

  colors?: StageColors;

  speed?: number;

  interactive?: boolean;
  className?: string;

  children?: ReactNode;
};

export type StagePass = {
  vert?: string;
  frag: string;
  mode?: 'triangles' | 'strip' | 'points';
  count?: number;
  instances?: number;

  depth?: boolean;
};

export type StageOptions = Pick<AgentFaceProps, 'state' | 'level' | 'interactive'> & {
  passes: StagePass[];

  image?: string;

  maxDpr?: number;

  settled?: number;
  colors?: StageColors;

  speed?: number;

  behind?: boolean;
};

const THEME_COLORS = [
  'color-mix(in oklab, var(--primary) 55%, black)',
  'var(--primary)',
  'var(--ember-via)',
  'var(--ember-to)',
  'color-mix(in oklab, var(--ember-to) 35%, white)',
];

const COMMON = `#version 300 es
precision highp float;
precision highp int;
#define PI 3.14159265
#define TAU 6.2831853
uniform float uT, uV, uB, uLevel, uLight, uHover, uPic;
uniform float uI, uL, uK, uC, uS, uR;
uniform vec2 uRes, uFit, uMouse;
uniform float uDpr;
uniform vec4 uBox;
uniform vec3 uSpin;
uniform vec3 uTap;
float tapWave(vec2 point) {
  if (uTap.z >= 1.0) return 0.0;
  float d = length(point - uTap.xy) - 1.6 * uTap.z;
  return exp(-64.0 * d * d) * (1.0 - smoothstep(0.32, 1.0, uTap.z));
}
float tapBeat() {
  return smoothstep(0.0, 0.22, uTap.z) * (1.0 - smoothstep(0.22, 1.0, uTap.z));
}
uniform vec3 uInk, uBg, uTint, uCol[5];
uniform sampler2D uImg;

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

uint pcg(uint v) {
  uint s = v * 747796405u + 2891336453u;
  uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
float rnd(int i, int k) { return float(pcg(uint(i) * 7u + uint(k) * 92821u + 17u)) / 4294967295.0; }
float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float h31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }

float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }

vec3 ramp(float t) { t = clamp(t, 0.0, 1.0) * 3.0; return mix(mix(uCol[0], uCol[1], smoothstep(0.0, 1.0, t)), mix(uCol[2], uCol[3], smoothstep(2.0, 3.0, t)), smoothstep(1.0, 2.0, t)); }

vec3 clay(float t) {
  t = clamp(t, 0.0, 1.0);
  return uTint * (uLight > 0.5 ? mix(vec3(0.20), vec3(1.0), t) : mix(vec3(0.035), vec3(0.97), t));
}

vec3 pic(vec2 uv) { return texture(uImg, vec2(uv.x, 1.0 - uv.y)).rgb; }

vec4 cam(vec3 p) { float w = 1.0 - p.z / 4.4; return vec4(p.xy * uFit, -p.z * 0.22 * w, w); }

const vec3 SUN = vec3(-0.46, 0.70, 0.55);
`;

const GRAIN = `// How far a pixel is from the marked element, in CSS pixels
float fromBox(vec2 px) { if (uBox.z <= 0.0) return length(px - uBox.xy) / uDpr + 40.0; vec2 d = abs(px - uBox.xy) - uBox.zw; return (length(max(d, 0.0)) + min(max(d.x, d.y), 0.0)) / uDpr; }

float grain() { return (h21(gl_FragCoord.xy + fract(uT) * 61.0) - 0.5) / 128.0; }
`;

const FULL_SCREEN = `out vec2 v;
void main() {
  vec2 q = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2.0 - 1.0;
  v = q / uFit;
  gl_Position = vec4(q, 0.0, 1.0);
}`;

function simulatedVoice(t: number) {
  const syllable = (0.5 + 0.5 * Math.sin(t * 9.1 + Math.sin(t * 3.3) * 1.6)) ** 1.4;
  const phrase = Math.min(
    1,
    Math.max(0, 0.62 + 0.7 * Math.sin(t * 1.15) + 0.35 * Math.sin(t * 2.7 + 1)),
  );
  return 0.08 + 0.92 * syllable * phrase;
}

type Rgb = [number, number, number];
let probe: CanvasRenderingContext2D | null = null;

function readColour(css: string): Rgb | null {
  probe ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!probe || !css) return null;
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = css;
  probe.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0, a = 0] = probe.getImageData(0, 0, 1, 1).data;
  return a < 128 ? null : [r / 255, g / 255, b / 255];
}

function surfaceBehind(el: Element): Rgb {
  for (let e: Element | null = el; e; e = e.parentElement) {
    const color = readColour(getComputedStyle(e).backgroundColor);
    if (color) return color;
  }
  return [1, 1, 1];
}

const MAX_LIVE = 12;

const SETTLED = 600;

const running = new Set<() => void>();

const waiting = new Set<() => void>();

const held = new Set<() => void>();
const oldest = <T>(set: Set<T>) => set.values().next().value;

const nextTurn = () => {
  if (running.size >= MAX_LIVE) return;
  const next = oldest(waiting) ?? oldest(held);
  if (!next) return;
  waiting.delete(next);
  held.delete(next);
  next();
};

export function useAgentStage({
  passes,
  state = 'idle',
  level,
  image,
  interactive = true,
  maxDpr = 2,
  settled = 6,
  colors,
  speed: tempo = 1,
  behind = false,
}: StageOptions) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const live = useRef({ state, level, interactive, colors, tempo });
  const kick = useRef<() => void>(() => {});

  useEffect(() => {
    live.current = { state, level, interactive, colors, tempo };
    kick.current();
  }, [state, level, interactive, colors, tempo]);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;

    let still: HTMLCanvasElement | null = null;
    const again = () => kick.current();

    const mount = () => {
      const canvas = document.createElement('canvas');
      canvas.setAttribute('aria-hidden', 'true');
      Object.assign(canvas.style, {
        position: 'absolute',
        inset: '0',
        width: '100%',
        height: '100%',
        opacity: '0',
        transition: 'opacity 300ms cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: 'none',
        ...(behind && { zIndex: '-1' }),
      });
      host.appendChild(canvas);
      const gl = canvas.getContext('webgl2', {
        alpha: true,
        antialias: true,
        premultipliedAlpha: true,
      });
      if (!gl) {
        canvas.remove();
        return () => {};
      }

      const programs = passes.map((pass) => {
        const program = gl.createProgram()!;
        for (const [type, source] of [
          [gl.VERTEX_SHADER, COMMON + (pass.vert ?? FULL_SCREEN)],
          [
            gl.FRAGMENT_SHADER,
            `${COMMON}${GRAIN}${pass.vert ? '' : 'in vec2 v;\n'}out vec4 o;\n${pass.frag}`,
          ],
        ] as const) {
          const shader = gl.createShader(type)!;
          gl.shaderSource(shader, source);
          gl.compileShader(shader);
          if (
            process.env.NODE_ENV !== 'production' &&
            !gl.getShaderParameter(shader, gl.COMPILE_STATUS)
          )
            console.error('useAgentStage:', gl.getShaderInfoLog(shader));
          gl.attachShader(program, shader);
          gl.deleteShader(shader);
        }
        gl.linkProgram(program);
        const found = new Map<string, WebGLUniformLocation | null>();
        const at = (name: string) => {
          if (!found.has(name)) found.set(name, gl.getUniformLocation(program, name));
          return found.get(name)!;
        };
        return { pass, program, at };
      });

      let disposed = false;
      let raf = 0;
      let last = 0;
      let frame = 0;
      let shownAt = 0;
      let pictured = 0;

      gl.bindVertexArray(gl.createVertexArray());
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([128, 128, 128, 255]),
      );
      if (image) {
        const picture = new Image();
        picture.crossOrigin = 'anonymous';
        picture.src = image;
        picture.decode().then(
          () => {
            if (disposed) return;
            const side = Math.min(picture.naturalWidth, picture.naturalHeight);
            const square = document.createElement('canvas');
            square.width = square.height = Math.min(1024, side);
            square
              .getContext('2d')!
              .drawImage(
                picture,
                (picture.naturalWidth - side) / 2,
                (picture.naturalHeight - side) * 0.3,
                side,
                side,
                0,
                0,
                square.width,
                square.height,
              );
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, square);
            gl.generateMipmap(gl.TEXTURE_2D);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            pictured = 1;
            kick.current();
          },
          () => {},
        );
      }

      let ink: Rgb = [1, 1, 1];
      let tint: Rgb = [1, 1, 1];
      let surface: Rgb = [0, 0, 0];
      let light = 0;
      const palette = new Float32Array(15);
      const box: [number, number, number, number] = [0.5, 0.5, 0, 0];
      const findBox = () => {
        const el = host.querySelector('[data-origin]');
        if (!el?.getClientRects().length) {
          box[2] = box[3] = 0;
          return;
        }
        const a = host.getBoundingClientRect();
        const b = el.getBoundingClientRect();
        box[0] = (b.left + b.width / 2 - a.left) / a.width;
        box[1] = 1 - (b.top + b.height / 2 - a.top) / a.height;
        box[2] = b.width / 2 / a.width;
        box[3] = b.height / 2 / a.height;
      };
      const readColors = () => {
        const style = getComputedStyle(host);
        const themed = (css: string) =>
          readColour(
            css.replace(/var\((--[\w-]+)\)/g, (_, name) => style.getPropertyValue(name).trim()),
          );
        ink = themed('var(--foreground)') ?? ink;
        surface = surfaceBehind(host);
        light = surface[0] * 0.3 + surface[1] * 0.59 + surface[2] * 0.11 > 0.5 ? 1 : 0;
        const given = live.current.colors ?? THEME_COLORS;
        const set = given && ('dark' in given ? (light ? given.light : given.dark) : given);
        for (let i = 0; i < 5; i++)
          palette.set(themed(set[Math.min(i, set.length - 1)] as string) ?? ink, i * 3);
        const primary = themed('var(--primary)') ?? ink;
        const most = Math.max(...primary, 0.001);
        tint = [primary[0] / most, primary[1] / most, primary[2] / most];
      };
      const theme = new MutationObserver(() => {
        readColors();
        shownAt = 0;
        kick.current();
      });
      theme.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class', 'style', 'data-preset', 'data-surface'],
      });

      const slot = (s: AgentFaceState) =>
        ({ idle: 0, listening: 1, thinking: 2, searching: 2, creating: 3, speaking: 4 })[s];
      const weight = [0, 1, 2, 3, 4].map((i) => Number(i === slot(live.current.state))) as [
        number,
        number,
        number,
        number,
        number,
      ];
      const speed = [0, 0, 0, 0, 0];
      let hurry = Number(live.current.state === 'searching');
      let time = 60;
      let voiced = 0;
      let loud = 0;
      const spin: [number, number, number] = [0, 0, 0];
      let built = 0;
      let was = live.current.state;
      const tap = { x: 0, y: 0, age: 1 };
      const pointer = { x: 0, y: 0, toX: 0, toY: 0, on: 0, hover: 0 };

      const draw = (now: number) => {
        raf = 0;
        const { state, level, interactive, tempo } = live.current;
        const real = last ? Math.min((now - last) / 1000, 0.05) : 0;
        last = now;
        if (reduce || frame++ % 20 === 0) {
          readColors();
          findBox();
        }

        const omega = behind ? 4.2 : 13;
        const decay = Math.exp(-omega * real);
        for (let i = 0; i < 5; i++) {
          const to = Number(i === slot(state));
          if (reduce) weight[i] = to;
          else {
            const offset = (weight[i] ?? 0) - to;
            const impulse = ((speed[i] ?? 0) + omega * offset) * real;
            weight[i] = to + (offset + impulse) * decay;
            speed[i] = ((speed[i] ?? 0) - omega * impulse) * decay;
          }
        }
        hurry += (Number(state === 'searching') - hurry) * (reduce ? 1 : 1 - decay);
        time +=
          real *
          tempo *
          (0.75 +
            (weight[1] ?? 0) * 0.1 +
            (weight[2] ?? 0) * 0.55 +
            (weight[3] ?? 0) * 0.25 +
            (weight[4] ?? 0) * 0.25 +
            hurry * 0.9);
        if (state === 'creating') built = reduce ? settled : was === 'creating' ? built + real : 0;
        if (!reduce) {
          spin[0] = (spin[0] ?? 0) + real * (weight[0] ?? 0);
          spin[1] += real * weight[2] * (1 - hurry);
          spin[2] += real * weight[3];
        }
        was = state;

        const given = typeof level === 'object' ? level?.current : level;
        const amplitude =
          typeof given === 'number' && Number.isFinite(given)
            ? Math.max(0, Math.min(1, given))
            : reduce
              ? 0.6
              : simulatedVoice(now / 1000);
        const heard = amplitude * (weight[4] + weight[1] * 0.55);
        loud += (heard - loud) * (reduce ? 1 : 1 - Math.exp(-real * 14));
        voiced += real * (0.6 + loud * 5);
        const follow = reduce ? 1 : 1 - Math.exp(-real * 15);
        tap.age = interactive && !reduce ? Math.min(1, tap.age + real / 0.4) : 1;
        pointer.x += (pointer.toX - pointer.x) * follow;
        pointer.y += (pointer.toY - pointer.y) * follow;
        pointer.hover += (Number(pointer.on && interactive) - pointer.hover) * follow;

        const zoom = (host as Element & { currentCSSZoom?: number }).currentCSSZoom ?? 1;
        const dpr = Math.min(window.devicePixelRatio || 1, maxDpr) * zoom;
        const w = Math.max(1, Math.round(host.clientWidth * dpr));
        const h = Math.max(1, Math.round(host.clientHeight * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        const least = Math.min(w, h);
        const activate = gl.useProgram.bind(gl);
        for (const { pass, program, at } of programs) {
          activate(program);
          gl.uniform1f(at('uT'), time);
          gl.uniform1f(at('uV'), voiced);
          gl.uniform1f(at('uB'), built);
          gl.uniform3fv(at('uSpin'), spin);
          gl.uniform3f(at('uTap'), tap.x, tap.y, tap.age);
          gl.uniform1f(at('uLevel'), loud);
          gl.uniform1f(at('uLight'), light);
          gl.uniform1f(at('uHover'), pointer.hover);
          gl.uniform1f(at('uPic'), pictured);
          gl.uniform1f(at('uI'), weight[0]);
          gl.uniform1f(at('uL'), weight[1]);
          gl.uniform1f(at('uK'), weight[2]);
          gl.uniform1f(at('uC'), weight[3]);
          gl.uniform1f(at('uS'), weight[4]);
          gl.uniform1f(at('uR'), hurry);
          gl.uniform2f(at('uRes'), w, h);
          gl.uniform1f(at('uDpr'), dpr);
          gl.uniform4f(at('uBox'), box[0] * w, box[1] * h, box[2] * w, box[3] * h);
          gl.uniform2f(at('uFit'), least / w, least / h);
          gl.uniform2f(at('uMouse'), pointer.x * pointer.hover, pointer.y * pointer.hover);
          gl.uniform3f(at('uInk'), ...ink);
          gl.uniform3f(at('uBg'), ...surface);
          gl.uniform3f(at('uTint'), ...tint);
          if (at('uCol')) gl.uniform3fv(at('uCol'), palette);
          if (pass.depth) {
            gl.enable(gl.DEPTH_TEST);
            gl.disable(gl.BLEND);
          } else {
            gl.disable(gl.DEPTH_TEST);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
          }
          const mode =
            pass.mode === 'strip'
              ? gl.TRIANGLE_STRIP
              : pass.mode === 'points'
                ? gl.POINTS
                : gl.TRIANGLES;
          gl.drawArraysInstanced(mode, 0, pass.count ?? 3, pass.instances ?? 1);
        }
        canvas.style.opacity = '1';
        shownAt ||= now;
        still?.remove();
        still = null;
        if (waiting.size && oldest(running) === again && (reduce || now - shownAt > SETTLED))
          return hold(canvas);
        if (!reduce) raf = requestAnimationFrame(draw);
      };

      kick.current = () => {
        if (!disposed && !raf) raf = requestAnimationFrame(draw);
      };

      const move = (e: PointerEvent) => {
        if (!e.isPrimary || reduce || !live.current.interactive) return;
        const r = host.getBoundingClientRect();
        const half = Math.min(r.width, r.height) / 2;
        if (!half) return;
        pointer.toX = (e.clientX - r.left - r.width / 2) / half;
        pointer.toY = -(e.clientY - r.top - r.height / 2) / half;
        pointer.on = 1;
      };
      const down = (e: PointerEvent) => {
        if (behind || reduce || !e.isPrimary || e.button !== 0 || !live.current.interactive) return;
        move(e);
        tap.x = pointer.toX;
        tap.y = pointer.toY;
        tap.age = 0;
      };
      const leave = () => {
        pointer.on = 0;
      };
      const lift = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') leave();
      };
      const dropped = () => {
        if (disposed) return;
        release();
        waiting.add(retry);
      };
      canvas.addEventListener('webglcontextlost', dropped);
      host.addEventListener('pointerdown', down);
      host.addEventListener('pointermove', move);
      host.addEventListener('pointerup', lift);
      host.addEventListener('pointercancel', leave);
      host.addEventListener('pointerleave', leave);
      const resize = new ResizeObserver(() => kick.current());
      resize.observe(host);
      kick.current();

      return () => {
        disposed = true;
        cancelAnimationFrame(raf);
        resize.disconnect();
        theme.disconnect();
        host.removeEventListener('pointerdown', down);
        host.removeEventListener('pointermove', move);
        host.removeEventListener('pointerup', lift);
        host.removeEventListener('pointercancel', leave);
        host.removeEventListener('pointerleave', leave);
        kick.current = () => {};
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        canvas.remove();
      };
    };

    let unmount: (() => void) | null = null;
    const release = () => {
      unmount?.();
      unmount = null;
      running.delete(again);
    };
    const hold = (canvas: HTMLCanvasElement) => {
      still = document.createElement('canvas');
      still.setAttribute('aria-hidden', 'true');
      still.style.cssText = canvas.style.cssText;
      still.width = canvas.width;
      still.height = canvas.height;
      still.getContext('2d')?.drawImage(canvas, 0, 0);
      host.appendChild(still);
      release();
      held.add(retry);
      nextTurn();
      if (waiting.size) oldest(running)?.();
    };
    const exit = () => {
      waiting.delete(retry);
      held.delete(retry);
      still?.remove();
      still = null;
      if (!unmount) return;
      release();
      nextTurn();
    };
    const retry = () => {
      if (unmount) return;
      if (running.size >= MAX_LIVE) {
        waiting.add(retry);
        oldest(running)?.();
        return;
      }
      running.add(again);
      unmount = mount();
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) exit();
        else if (!waiting.has(retry) && !held.has(retry)) retry();
      },
      { rootMargin: '80px' },
    );
    io.observe(host);
    const themed = new MutationObserver(() => {
      if (!held.delete(retry)) return;
      waiting.add(retry);
      if (running.size < MAX_LIVE) nextTurn();
      else oldest(running)?.();
    });
    themed.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'style', 'data-preset', 'data-surface'],
    });
    return () => {
      io.disconnect();
      themed.disconnect();
      exit();
    };
  }, [passes, image, maxDpr, settled, behind, reduce]);

  return ref;
}
