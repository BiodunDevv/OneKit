'use client';

import { type RefObject, useCallback, useEffect, useRef, useState } from 'react';
import type { Camera, Color, Material, Mesh, Scene, Texture, WebGLRenderer } from 'three';

declare const process: { env: { NODE_ENV?: string } };

type Kit = typeof import('three');

export interface StageView {
  kit: Kit;
  renderer: WebGLRenderer;
  host: HTMLElement;
  pointer: { x: number; y: number; inside: boolean };
  still: boolean;
  colour: (token: string) => Color;
  wake: () => void;
}

export interface StageScene {
  scene: Scene;
  camera: Camera;
  exposure?: number;
  frame?: (delta: number, elapsed: number) => boolean;
  resize?: (width: number, height: number) => void;
  paint?: () => void;
  dispose?: () => void;
}

export type StageBuild = (view: StageView) => StageScene | Promise<StageScene>;
export type StageState = 'waiting' | 'ready' | 'failed';

interface Runner {
  step: (now: number) => boolean;
  refit: () => void;
  wake: () => void;
}

interface Engine {
  kit: Kit;
  renderer: WebGLRenderer;
}

const MAX_PIXELS = 1_600_000;
const SLOW_FRAME = 21;
const SAMPLE = 30;
const HEAVY_FRAME = 40;
const STUCK_FRAME = 100;

const runners = new Set<Runner>();
const awake = new Set<Runner>();
let engine: Promise<Engine | null> | null = null;
let closing: ReturnType<typeof setTimeout> | undefined;
let loop = 0;
let before = 0;
let quality = 1;
let frames = 0;
let spent = 0;
let previous = 0;
let settled = false;
let stuck = 0;

function watchSpeed(gap: number) {
  if (settled || gap > 120) return;
  frames += 1;
  spent += gap;
  if (frames < SAMPLE) return;
  const average = spent / frames;
  frames = 0;
  spent = 0;
  if (average <= SLOW_FRAME) return;
  if (previous && average > previous * 0.92) {
    settled = true;
    quality = Math.min(1, quality / 0.8);
  } else {
    previous = average;
    quality *= 0.8;
    settled = quality < 0.55;
  }
  for (const runner of runners) runner.refit();
}

/** Frames this slow are too few to average, so two in a row lower the quality at once. */
function watchCost(cost: number) {
  stuck = cost > STUCK_FRAME ? stuck + 1 : 0;
  if (stuck < 2 || quality < 0.55) return;
  stuck = 0;
  quality *= 0.6;
  settled = quality < 0.55;
  for (const runner of runners) runner.refit();
}

function tick(now: number) {
  const began = performance.now();
  if (before) watchSpeed(now - before);
  before = now;
  for (const runner of awake) {
    if (!runner.step(now)) awake.delete(runner);
  }
  const cost = performance.now() - began;
  watchCost(cost);
  if (awake.size && cost > HEAVY_FRAME) {
    // Drawing this slowly would block the page, so the rest of it gets a turn first.
    before = 0;
    loop = 1;
    setTimeout(
      () => {
        loop = requestAnimationFrame(tick);
      },
      Math.min(2000, cost * 2),
    );
  } else if (awake.size) {
    loop = requestAnimationFrame(tick);
  } else {
    loop = 0;
    before = 0;
    frames = 0;
    spent = 0;
  }
}

function rouse(runner: Runner) {
  awake.add(runner);
  if (!loop) loop = requestAnimationFrame(tick);
}

async function open(): Promise<Engine | null> {
  const canvas = document.createElement('canvas');
  const wishes: WebGLContextAttributes = {
    alpha: true,
    antialias: true,
    depth: true,
    stencil: false,
    premultipliedAlpha: true,
    powerPreference: 'high-performance',
  };
  const fast = canvas.getContext('webgl2', { ...wishes, failIfMajorPerformanceCaveat: true });
  const context = fast ?? canvas.getContext('webgl2', { ...wishes, antialias: false });
  if (!context) return null;
  if (!fast) {
    // No graphics chip: the processor draws every pixel, so it is given far fewer.
    quality = 0.4;
    settled = true;
  }
  const kit = await import('three');
  const renderer = new kit.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setPixelRatio(1);
  renderer.setClearColor(0, 0);
  renderer.setScissorTest(true);
  renderer.debug.checkShaderErrors = process.env.NODE_ENV !== 'production';
  canvas.addEventListener('webglcontextrestored', () => {
    for (const runner of runners) runner.wake();
  });
  return { kit, renderer };
}

function tone({ kit, renderer }: Engine, { exposure }: StageScene) {
  renderer.toneMapping = exposure ? kit.ACESFilmicToneMapping : kit.NoToneMapping;
  renderer.toneMappingExposure = exposure ?? 1;
}

function hold() {
  clearTimeout(closing);
  engine ??= open().catch(() => null);
  return engine;
}

function release() {
  if (runners.size) return;
  clearTimeout(closing);
  closing = setTimeout(async () => {
    if (runners.size || !engine) return;
    const old = engine;
    engine = null;
    const opened = await old;
    opened?.renderer.dispose();
    opened?.renderer.forceContextLoss();
  }, 5000);
}

function clear(scene: Scene) {
  scene.traverse((item) => {
    const mesh = item as Mesh;
    mesh.geometry?.dispose();
    const materials = ([] as Material[]).concat(mesh.material ?? []);
    for (const material of materials) {
      for (const value of Object.values(material)) {
        if ((value as Texture | null)?.isTexture) (value as Texture).dispose();
      }
      const uniforms = (material as { uniforms?: Record<string, { value: unknown }> }).uniforms;
      for (const { value } of Object.values(uniforms ?? {})) {
        if ((value as Texture | null)?.isTexture) (value as Texture).dispose();
      }
      material.dispose();
    }
    if ('isInstancedMesh' in item) (item as unknown as { dispose: () => void }).dispose();
  });
}

/** Sends pictures to the graphics card a few at a time, so no single frame carries them all. */
async function upload(scene: Scene, renderer: WebGLRenderer, stopped: () => boolean) {
  const found = new Set<Texture>();
  const add = (value: unknown) => {
    const texture = value as Texture | null;
    if (texture?.isTexture && texture.image) found.add(texture);
  };
  scene.traverse((item) => {
    for (const material of ([] as Material[]).concat((item as Mesh).material ?? [])) {
      for (const value of Object.values(material)) add(value);
      const { uniforms = {} } = material as { uniforms?: Record<string, { value: unknown }> };
      for (const { value } of Object.values(uniforms)) add(value);
    }
  });
  let began = performance.now();
  for (const texture of found) {
    // Unpacked away from the main thread, before it is needed.
    const { image } = texture;
    if (image instanceof HTMLImageElement) await image.decode().catch(() => {});
    if (stopped()) return;
    if (
      texture.version > 0 &&
      !('isRenderTargetTexture' in texture && texture.isRenderTargetTexture)
    )
      renderer.initTexture(texture);
    if (performance.now() - began < 5) continue;
    await new Promise((resolve) => setTimeout(resolve, 16));
    began = performance.now();
  }
}

let swatch: CanvasRenderingContext2D | null = null;

function readColour(kit: Kit, host: HTMLElement, token: string) {
  swatch ??= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext(
    '2d',
    { willReadFrequently: true },
  );
  const colour = new kit.Color();
  if (!swatch) return colour;
  const style = getComputedStyle(host);
  swatch.clearRect(0, 0, 1, 1);
  swatch.fillStyle = style.color;
  swatch.fillStyle = token.startsWith('--')
    ? style.getPropertyValue(token).trim() || style.color
    : token;
  swatch.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0] = swatch.getImageData(0, 0, 1, 1).data;
  return colour.setRGB(r / 255, g / 255, b / 255, kit.SRGBColorSpace);
}

function start(
  canvas: HTMLCanvasElement,
  build: StageBuild,
  still: () => boolean,
  report: (state: StageState) => void,
  early: boolean,
) {
  const host = canvas.parentElement as HTMLElement;
  const paper = canvas.getContext('2d');
  let gone = false;
  let begun = false;
  let visible = false;
  let resized = true;
  let recolour = false;
  let shown = false;
  let width = 0;
  let height = 0;
  let last = 0;
  let elapsed = 0;
  let touched: PointerEvent | null = null;
  let stage: StageScene | null = null;
  let opened: Engine | null = null;
  const pointer = { x: 0, y: 0, inside: false };

  const runner: Runner = {
    wake() {
      if (stage && (visible || !shown) && !document.hidden) rouse(runner);
    },
    refit() {
      resized = true;
      runner.wake();
    },
    step(now) {
      if (gone || !stage || !opened || !paper || (!visible && shown) || document.hidden) {
        last = 0;
        return false;
      }
      const { renderer } = opened;
      if (renderer.getContext().isContextLost()) return false;
      if (resized) {
        resized = false;
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        if (!width || !height) return false;
        const ratio = Math.min(
          2,
          window.devicePixelRatio || 1,
          Math.sqrt(MAX_PIXELS / (width * height)),
        );
        canvas.width = Math.max(1, Math.round(width * ratio * quality));
        canvas.height = Math.max(1, Math.round(height * ratio * quality));
        stage.resize?.(width, height);
      }
      if (recolour) {
        recolour = false;
        stage.paint?.();
      }
      if (touched) {
        const box = host.getBoundingClientRect();
        pointer.x = ((touched.clientX - box.left) / box.width) * 2 - 1;
        pointer.y = 1 - ((touched.clientY - box.top) / box.height) * 2;
        touched = null;
      }
      const delta = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      if (!still()) elapsed += delta;
      const more = stage.frame?.(delta, elapsed) ?? false;
      const drawing = renderer.domElement;
      if (drawing.width < canvas.width || drawing.height < canvas.height) {
        renderer.setSize(
          Math.max(drawing.width, canvas.width),
          Math.max(drawing.height, canvas.height),
          false,
        );
      }
      tone(opened, stage);
      renderer.setViewport(0, 0, canvas.width, canvas.height);
      renderer.setScissor(0, 0, canvas.width, canvas.height);
      renderer.render(stage.scene, stage.camera);
      paper.clearRect(0, 0, canvas.width, canvas.height);
      paper.drawImage(
        drawing,
        0,
        drawing.height - canvas.height,
        canvas.width,
        canvas.height,
        0,
        0,
        canvas.width,
        canvas.height,
      );
      if (!shown) {
        shown = true;
        report('ready');
      }
      if (more && visible) return true;
      last = 0;
      return false;
    },
  };

  const begin = async () => {
    begun = true;
    runners.add(runner);
    opened = await hold();
    if (gone) return;
    if (!opened || !paper) {
      report('failed');
      return;
    }
    const { kit, renderer } = opened;
    try {
      const made = await build({
        kit,
        renderer,
        host,
        pointer,
        get still() {
          return still();
        },
        colour: (token) => readColour(kit, host, token),
        wake: runner.wake,
      });
      if (gone) {
        made.dispose?.();
        clear(made.scene);
        return;
      }
      made.resize?.(canvas.clientWidth || 1, canvas.clientHeight || 1);
      made.paint?.();
      tone(opened, made);
      await renderer.compileAsync(made.scene, made.camera);
      await upload(made.scene, renderer, () => gone);
      if (gone) {
        made.dispose?.();
        clear(made.scene);
        return;
      }
      stage = made;
      runner.wake();
    } catch {
      if (!gone) report('failed');
    }
  };

  const near = new IntersectionObserver(
    (entries) => {
      if (!entries.at(-1)?.isIntersecting || begun) return;
      near.disconnect();
      begin();
    },
    { rootMargin: '300px' },
  );
  const seen = new IntersectionObserver((entries) => {
    visible = Boolean(entries.at(-1)?.isIntersecting);
    runner.wake();
  });
  const bounds = new ResizeObserver(runner.refit);
  const look = new MutationObserver(() => {
    recolour = true;
    runner.wake();
  });
  const move = (event: PointerEvent) => {
    touched = event;
    pointer.inside = true;
    runner.wake();
  };
  const leave = () => {
    pointer.inside = false;
    runner.wake();
  };

  const ahead = early
    ? setTimeout(() => {
        const ready = () => {
          if (begun || gone) return;
          near.disconnect();
          begin();
        };
        if ('requestIdleCallback' in window) requestIdleCallback(ready, { timeout: 2000 });
        else ready();
      }, 1800)
    : undefined;
  near.observe(canvas);
  seen.observe(canvas);
  bounds.observe(canvas);
  look.observe(document.documentElement, { attributes: true });
  document.addEventListener('visibilitychange', runner.wake);
  host.addEventListener('pointermove', move, { passive: true });
  host.addEventListener('pointerdown', move, { passive: true });
  host.addEventListener('pointerleave', leave);

  return {
    wake: runner.wake,
    stop() {
      gone = true;
      runners.delete(runner);
      awake.delete(runner);
      clearTimeout(ahead);
      near.disconnect();
      seen.disconnect();
      bounds.disconnect();
      look.disconnect();
      document.removeEventListener('visibilitychange', runner.wake);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerdown', move);
      host.removeEventListener('pointerleave', leave);
      if (stage) {
        stage.dispose?.();
        clear(stage.scene);
      }
      release();
    },
  };
}

export function useThreeStage(
  canvas: RefObject<HTMLCanvasElement | null>,
  build: StageBuild,
  {
    still = false,
    version = '',
    early = false,
  }: { still?: boolean; version?: string; early?: boolean } = {},
) {
  const [state, setState] = useState<StageState>('waiting');
  const latest = useRef(build);
  const quiet = useRef(still);
  const running = useRef<ReturnType<typeof start>>(undefined);

  useEffect(() => {
    latest.current = build;
  });
  useEffect(() => {
    quiet.current = still;
    running.current?.wake();
  }, [still]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: A new version builds the scene again.
  useEffect(() => {
    if (!canvas.current || typeof IntersectionObserver === 'undefined') return;
    const stage = start(
      canvas.current,
      (view) => latest.current(view),
      () => quiet.current,
      setState,
      early,
    );
    running.current = stage;
    return () => {
      running.current = undefined;
      stage.stop();
    };
  }, [canvas, version]);

  const wake = useCallback(() => running.current?.wake(), []);
  return { state, wake };
}
