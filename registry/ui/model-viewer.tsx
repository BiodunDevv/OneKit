'use client';

import { Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import {
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type PointerEvent,
  useRef,
  useState,
} from 'react';
import { type StageBuild, useThreeStage } from '@/registry/lib/three-stage';
import { cn } from '@/registry/lib/utils';

export interface ModelViewerProps extends Omit<ComponentPropsWithRef<'section'>, 'children'> {
  src: string;
  alt: string;
  spin?: boolean;
  shadow?: boolean;
  poster?: string;
}

const STEP = Math.PI / 12;
const FIRST = { yaw: 0.65, pitch: 0.2, zoom: 1 };
const limit = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
const tool =
  'grid size-9 place-items-center rounded-full text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4';

export function ModelViewer({
  src,
  alt,
  spin = true,
  shadow = true,
  poster,
  className,
  ...props
}: ModelViewerProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = Boolean(useReducedMotion());
  const [turning, setTurning] = useState(spin);
  const live = useRef(spin);
  const goal = useRef({ ...FIRST });
  const drag = useRef<{ x: number; y: number; time: number; vx: number } | null>(null);
  const fling = useRef(0);

  const build: StageBuild = async (view) => {
    const { kit, renderer } = view;
    const [{ GLTFLoader }, { MeshoptDecoder }, { RoomEnvironment }] = await Promise.all([
      import('three/addons/loaders/GLTFLoader.js'),
      import('three/addons/libs/meshopt_decoder.module.js'),
      import('three/addons/environments/RoomEnvironment.js'),
    ]);
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    const { scene: model } = await loader.loadAsync(src);
    const scene = new kit.Scene();
    const camera = new kit.PerspectiveCamera(32, 1, 0.1, 50);
    const box = new kit.Box3().setFromObject(model);
    const size = box.getSize(new kit.Vector3());
    const radius = size.length() / 2 || 1;
    const holder = new kit.Group();
    model.position.sub(box.getCenter(new kit.Vector3()));
    holder.add(model);
    holder.scale.setScalar(1 / radius);
    scene.add(holder);
    const maker = new kit.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const studio = maker.fromScene(room, 0.03);
    room.dispose();
    maker.dispose();
    scene.environment = studio.texture;
    const lamp = new kit.DirectionalLight(0xffffff, 1.4);
    lamp.position.set(3, 5, 4);
    scene.add(lamp);
    const haze = Object.assign(document.createElement('canvas'), { width: 128, height: 128 });
    const pen = haze.getContext('2d');
    if (shadow && pen) {
      const blur = pen.createRadialGradient(64, 64, 26, 64, 64, 64);
      blur.addColorStop(0, 'black');
      blur.addColorStop(1, 'transparent');
      pen.fillStyle = blur;
      pen.fillRect(0, 0, 128, 128);
      const ground = new kit.Mesh(
        new kit.PlaneGeometry(size.x * 1.42, size.z * 1.16).rotateX(-Math.PI / 2),
        new kit.MeshBasicMaterial({
          map: new kit.CanvasTexture(haze),
          transparent: true,
          opacity: 0.6,
          depthWrite: false,
        }),
      );
      ground.position.y = -size.y / 2;
      ground.renderOrder = -1;
      holder.add(ground);
    }
    const now = { ...FIRST };
    let away = 4;

    return {
      scene,
      camera,
      exposure: 1,
      resize(width, height) {
        camera.aspect = width / height;
        const half = Math.tan((camera.fov * Math.PI) / 360);
        const across = Math.hypot(size.x, size.z) / 2 / radius;
        const up = size.y / 2 / radius + across * 0.24;
        away =
          Math.max((across * 1.06) / (half * camera.aspect), (up * 1.25) / half) + across * 0.4;
        camera.updateProjectionMatrix();
      },
      frame(delta) {
        const aim = goal.current;
        const turn = live.current && !drag.current && !view.still;
        if (turn) aim.yaw += delta * 0.45;
        if (Math.abs(fling.current) > 0.01 && !drag.current) {
          aim.yaw += fling.current * delta;
          fling.current *= Math.exp(-delta * 4);
        } else if (!drag.current) {
          fling.current = 0;
        }
        const ease = view.still ? 1 : 1 - Math.exp(-delta * 14);
        now.yaw += (aim.yaw - now.yaw) * ease;
        now.pitch += (aim.pitch - now.pitch) * ease;
        now.zoom += (aim.zoom - now.zoom) * ease;
        const far = away / now.zoom;
        const flat = Math.cos(now.pitch) * far;
        camera.position.set(
          Math.sin(now.yaw) * flat,
          Math.sin(now.pitch) * far,
          Math.cos(now.yaw) * flat,
        );
        camera.lookAt(0, 0, 0);
        const left =
          Math.abs(aim.yaw - now.yaw) +
          Math.abs(aim.pitch - now.pitch) +
          Math.abs(aim.zoom - now.zoom);
        return turn || fling.current !== 0 || left > 0.0005;
      },
      dispose() {
        studio.dispose();
      },
    };
  };

  const { state, wake } = useThreeStage(canvas, build, { still, version: `${src} ${shadow}` });

  const turn = (on: boolean) => {
    live.current = on;
    setTurning(on);
    wake();
  };
  const nudge = (yaw: number, pitch: number, zoom = 1) => {
    if (live.current) turn(false);
    const aim = goal.current;
    aim.yaw += yaw;
    aim.pitch = limit(aim.pitch + pitch, shadow ? -0.02 : -1.35, 1.35);
    aim.zoom = limit(aim.zoom * zoom, 0.6, 2.6);
    wake();
  };
  const reset = () => {
    const near = Math.round((goal.current.yaw - FIRST.yaw) / (Math.PI * 2)) * Math.PI * 2;
    goal.current = { ...FIRST, yaw: FIRST.yaw + near };
    fling.current = 0;
    if (live.current) turn(false);
    wake();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const moves: Record<string, () => void> = {
      ArrowLeft: () => nudge(-STEP, 0),
      ArrowRight: () => nudge(STEP, 0),
      ArrowUp: () => nudge(0, STEP),
      ArrowDown: () => nudge(0, -STEP),
      '+': () => nudge(0, 0, 1.2),
      '=': () => nudge(0, 0, 1.2),
      '-': () => nudge(0, 0, 1 / 1.2),
      Home: reset,
    };
    const move = moves[event.key];
    if (!move || event.metaKey || event.ctrlKey || event.altKey) return;
    event.preventDefault();
    move();
  };
  const onMove = (event: PointerEvent) => {
    const from = drag.current;
    if (!from) return;
    const x = event.clientX - from.x;
    const y = event.clientY - from.y;
    const gap = Math.max(1, event.timeStamp - from.time);
    from.vx = -(x * 0.008) / (gap / 1000);
    from.x = event.clientX;
    from.y = event.clientY;
    from.time = event.timeStamp;
    nudge(-x * 0.008, y * 0.006);
  };
  const onUp = (event: PointerEvent) => {
    if (!drag.current) return;
    if (!still && event.timeStamp - drag.current.time < 60) {
      fling.current = limit(drag.current.vx, -7, 7);
    }
    drag.current = null;
    wake();
  };

  return (
    <section
      data-slot="model-viewer"
      data-state={state}
      aria-label={alt}
      {...props}
      className={cn('relative h-96 w-full overflow-hidden rounded-3xl bg-muted', className)}
    >
      <div
        role="application"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: The arrow keys turn the model.
        tabIndex={0}
        aria-label={`${alt}. Turn it with the arrow keys. Use plus and minus to zoom.`}
        onKeyDown={onKeyDown}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          fling.current = 0;
          drag.current = {
            x: event.clientX,
            y: event.clientY,
            time: event.timeStamp,
            vx: 0,
          };
        }}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="absolute inset-0 cursor-grab touch-pan-y rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset active:cursor-grabbing"
      >
        {poster && state !== 'ready' ? (
          // biome-ignore lint/performance/noImgElement: The kit works without Next.js.
          <img src={poster} alt="" className="absolute inset-0 size-full object-contain p-10" />
        ) : null}
        <canvas
          ref={canvas}
          className={cn(
            'size-full transition-opacity duration-300 motion-reduce:transition-none',
            state === 'ready' ? 'opacity-100' : 'opacity-0',
          )}
        />
      </div>
      {state === 'ready' ? (
        <div className="absolute inset-x-0 bottom-3 mx-auto flex w-fit gap-0.5 rounded-full border bg-card p-1">
          <button
            type="button"
            className={tool}
            aria-label="Zoom out"
            onClick={() => nudge(0, 0, 1 / 1.25)}
          >
            <Minus aria-hidden="true" />
          </button>
          <button
            type="button"
            className={tool}
            aria-label="Zoom in"
            onClick={() => nudge(0, 0, 1.25)}
          >
            <Plus aria-hidden="true" />
          </button>
          <button type="button" className={tool} aria-label="Reset the view" onClick={reset}>
            <RotateCcw aria-hidden="true" />
          </button>
          {spin && !still ? (
            <button
              type="button"
              className={tool}
              aria-label={turning ? 'Stop turning' : 'Keep turning'}
              onClick={() => turn(!turning)}
            >
              {turning ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            </button>
          ) : null}
        </div>
      ) : (
        <p
          role="status"
          className="pointer-events-none absolute inset-0 grid place-items-center p-6 text-center text-muted-foreground text-sm"
        >
          {state === 'failed' ? 'This model cannot be shown here.' : 'Loading the model'}
        </p>
      )}
    </section>
  );
}
