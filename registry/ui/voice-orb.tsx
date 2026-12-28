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

const DEFAULT_COLORS = ['var(--ember-via)', 'var(--ember-to)', 'var(--success)'] as const;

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
  const [failed, setFailed] = useState(false);
  const [base, light, dark] = colors;

  useEffect(() => {
    settings.current = { activity, active, speed };
    wake.current?.();
  }, [activity, active, speed]);

  useEffect(() => {
    const node = canvas.current;
    const host = wrap.current;
    if (!node || !host) return;
    const gl = node.getContext('webgl2', { antialias: false, powerPreference: 'low-power' });
    const program = gl?.createProgram();
    if (!gl || !program) return setFailed(true);
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return setFailed(true);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return setFailed(true);
    // biome-ignore lint/correctness/useHookAtTopLevel: WebGL useProgram, not a React hook.
    gl.useProgram(program);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = { size: at('size'), time: at('time'), activity: at('activity') };

    const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const paintColours = () => {
      if (!probe) return;
      for (const [name, value] of [
        ['base', base],
        ['light', light],
        ['dark', dark],
      ] as const) {
        host.style.color = value;
        probe.fillStyle = getComputedStyle(host).color;
        probe.fillRect(0, 0, 1, 1);
        const [r = 0, g = 0, b = 0] = probe.getImageData(0, 0, 1, 1).data;
        gl.uniform3f(at(name), r / 255, g / 255, b / 255);
      }
      host.style.color = '';
    };

    const scale = Math.min(window.devicePixelRatio, 2);
    node.width = Math.round(size * scale);
    node.height = Math.round(size * scale);
    gl.viewport(0, 0, node.width, node.height);
    gl.uniform2f(uniforms.size, node.width, node.height);
    paintColours();

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;
    let time = 0;
    let level = 0;
    let visible = false;
    const draw = () => {
      gl.uniform1f(uniforms.time, time);
      gl.uniform1f(uniforms.activity, level);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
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
      paintColours();
      sync();
    });
    seen.observe(node);
    theme.observe(document.documentElement, {
      attributeFilter: ['class', 'style', 'data-palette', 'data-surface'],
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
      gl.deleteProgram(program);
    };
  }, [base, light, dark, size]);

  const orb = (
    <span ref={wrap} className="block" style={{ width: size, height: size }}>
      {failed ? (
        <span className="block size-full rounded-full bg-gradient-to-br from-ember-to via-ember-via to-ember-from" />
      ) : (
        <canvas ref={canvas} className="block size-full" />
      )}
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
