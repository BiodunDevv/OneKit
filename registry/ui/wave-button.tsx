'use client';

import { type ComponentProps, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export const waveSurfaces = {
  liquid: `vec3 surface(vec2 p, float wave) {
    float shade = p.y / size.y - wave * 0.6;
    return mix(tintA, tintB, clamp(shade, 0.0, 1.0)) + max(wave, 0.0) * 0.5;
  }`,
  mercury: `vec3 surface(vec2 p, float wave) {
    float bands = sin(p.y * 0.22 + sin(p.x * 0.05 + time) * 2.0 + wave * 9.0);
    return mix(tintA, tintB, 0.5 + 0.5 * bands);
  }`,
  embers: `vec3 surface(vec2 p, float wave) {
    float spark = pow(noise(p * 0.12 - vec2(0.0, -time * 2.0)), 3.0);
    return tintB * 0.55 + tintA * (spark + abs(wave) * 1.6);
  }`,
  contour: `vec3 surface(vec2 p, float wave) {
    float height = noise(p * 0.03 + time * 0.1) * 6.0 + wave * 4.0;
    float line = smoothstep(0.42, 0.5, abs(fract(height) - 0.5));
    return mix(tintB, tintA, line);
  }`,
  grid: `vec3 surface(vec2 p, float wave) {
    float dot = smoothstep(3.0, 2.0, length(mod(p, 7.0) - 3.5));
    return tintB + tintA * dot * (0.25 + max(wave, 0.0) * 2.0);
  }`,
};

export type WaveSurface = keyof typeof waveSurfaces;

export interface WaveButtonProps extends ComponentProps<'button'> {
  surface?: WaveSurface;
}

const vertex = `attribute vec2 at; void main() { gl_Position = vec4(at, 0.0, 1.0); }`;

const fragment = (body: string) => `precision mediump float;
uniform vec2 size; uniform float time; uniform float density; uniform vec3 tap;
uniform vec3 tintA; uniform vec3 tintB;
float noise(vec2 p) {
  vec2 i = floor(p), f = smoothstep(0.0, 1.0, fract(p));
  vec4 h = fract(sin(vec4(0.0, 127.1, 311.7, 438.8) + dot(i, vec2(127.1, 311.7))) * 43758.5453);
  return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y);
}
${body}
void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y * density - gl_FragCoord.y) / density;
  float front = distance(p, tap.xy) - tap.z * 260.0;
  float wave = tap.z < 1.6 ? sin(front * 0.22) * exp(-abs(front) * 0.04) * exp(-tap.z * 1.8) : 0.0;
  gl_FragColor = vec4(surface(p, wave), 1.0);
}`;

function read(context: CanvasRenderingContext2D, color: string): [number, number, number] {
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0] = context.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

export function WaveButton({
  surface = 'liquid',
  className,
  children,
  onClick,
  ...props
}: WaveButtonProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const press = useRef<(x: number, y: number) => void>(() => {});

  useEffect(() => {
    const element = canvas.current;
    const gl = element?.getContext('webgl', { antialias: false });
    if (!element || !gl) return;

    const program = gl.createProgram();
    for (const [type, code] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment(waveSurfaces[surface])],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    const activate = gl.useProgram.bind(gl);
    activate(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const swatch = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let tap = { x: 0, y: 0, start: -10 };
    let frame = 0;
    let visible = true;

    const draw = (now: number) => {
      const width = element.clientWidth;
      const height = element.clientHeight;
      if (element.width !== Math.round(width * ratio)) {
        element.width = Math.round(width * ratio);
        element.height = Math.round(height * ratio);
      }
      const styles = getComputedStyle(element);
      gl.viewport(0, 0, element.width, element.height);
      gl.uniform2f(at('size'), width, height);
      gl.uniform1f(at('density'), ratio);
      gl.uniform1f(at('time'), still.matches ? 1 : now / 1000);
      gl.uniform3f(at('tap'), tap.x, tap.y, (now - tap.start) / 1000);
      if (swatch) {
        gl.uniform3f(at('tintA'), ...read(swatch, styles.getPropertyValue('--ember-via')));
        gl.uniform3f(at('tintB'), ...read(swatch, styles.getPropertyValue('--primary')));
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = visible && !still.matches ? requestAnimationFrame(draw) : 0;
    };

    press.current = (x, y) => {
      if (still.matches) return;
      tap = { x, y, start: performance.now() };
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
      gl.deleteProgram(program);
    };
  }, [surface]);

  return (
    <button
      type="button"
      {...props}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        press.current(
          event.detail ? event.clientX - box.left : box.width / 2,
          event.detail ? event.clientY - box.top : box.height / 2,
        );
        onClick?.(event);
      }}
      className={cn(
        'relative isolate inline-flex h-12 min-w-36 items-center justify-center overflow-hidden rounded-full bg-primary px-7 font-semibold text-primary-foreground text-sm shadow-lg transition-transform focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50',
        className,
      )}
    >
      <canvas
        ref={canvas}
        tabIndex={-1}
        aria-hidden="true"
        className="-z-10 absolute inset-0 size-full"
      />
      <span className="rounded-full bg-foreground px-3 py-1 text-background">{children}</span>
    </button>
  );
}
