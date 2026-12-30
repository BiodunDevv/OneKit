'use client';

import { BookOpen, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import {
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import type { Group, Mesh } from 'three';
import { type StageBuild, useThreeStage } from '@/registry/lib/three-stage';
import { cn } from '@/registry/lib/utils';

export interface ShowcaseBook {
  id: string;
  title: string;
  author: string;
  colour: string;
  ink?: string;
  cover?: string;
  about?: string;
  chapters?: string[];
}

export interface BookShowcaseProps extends Omit<ComponentPropsWithRef<'section'>, 'children'> {
  books: ShowcaseBook[];
  label?: string;
  defaultBook?: string;
  onBookChange?: (id: string) => void;
}

const W = 1.42;
const H = 2.14;
const D = 0.3;
const BOARD = 0.035;
const limit = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
const round =
  'grid size-10 place-items-center rounded-full border bg-card text-card-foreground outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring active:scale-95 motion-reduce:transform-none [&_svg]:size-5';

function sheet(width: number, height: number) {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  return { canvas, pen: canvas.getContext('2d') as CanvasRenderingContext2D };
}

function lay(pen: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && pen.measureText(next).width > width) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  return [...lines, line];
}

function drawCover(book: ShowcaseBook, font: string, ink: string) {
  const { canvas, pen } = sheet(512, 768);
  pen.fillStyle = book.colour;
  pen.fillRect(0, 0, 512, 768);
  pen.fillStyle = pen.strokeStyle = ink;
  pen.globalAlpha = 0.55;
  pen.lineWidth = 3;
  pen.strokeRect(34, 34, 444, 700);
  pen.beginPath();
  pen.arc(256, 560, 92, Math.PI, 0);
  pen.moveTo(112, 560);
  pen.lineTo(400, 560);
  pen.stroke();
  pen.globalAlpha = 1;
  pen.textAlign = 'center';
  pen.font = `700 58px ${font}`;
  let y = 168;
  for (const line of lay(pen, book.title, 380)) {
    pen.fillText(line, 256, y);
    y += 66;
  }
  pen.font = `500 27px ${font}`;
  pen.fillText(book.author, 256, 672);
  return canvas;
}

function drawSpine(book: ShowcaseBook, font: string, ink: string) {
  const { canvas, pen } = sheet(108, 768);
  pen.fillStyle = book.colour;
  pen.fillRect(0, 0, 108, 768);
  pen.translate(54, 384);
  pen.rotate(Math.PI / 2);
  pen.fillStyle = ink;
  pen.textAlign = 'center';
  pen.textBaseline = 'middle';
  pen.font = `700 42px ${font}`;
  pen.fillText(book.title, 0, 2, 660);
  return canvas;
}

function drawPage(book: ShowcaseBook, font: string) {
  const { canvas, pen } = sheet(512, 768);
  pen.fillStyle = 'white';
  pen.fillRect(0, 0, 512, 768);
  pen.fillStyle = 'black';
  pen.globalAlpha = 0.82;
  pen.font = `700 38px ${font}`;
  let y = 110;
  for (const line of lay(pen, book.title, 390)) {
    pen.fillText(line, 60, y);
    y += 46;
  }
  y += 26;
  pen.globalAlpha = 0.62;
  pen.font = `400 26px ${font}`;
  for (const chapter of book.chapters ?? []) {
    pen.fillText(chapter, 60, y, 390);
    y += 50;
  }
  if (!book.chapters?.length) {
    pen.globalAlpha = 0.14;
    for (; y < 690; y += 34) pen.fillRect(60, y, y % 5 ? 390 : 260, 8);
  }
  return canvas;
}

export function BookShowcase({
  books,
  label = 'Books',
  defaultBook,
  onBookChange,
  className,
  ...props
}: BookShowcaseProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = Boolean(useReducedMotion());
  const [active, setActive] = useState(() =>
    Math.max(
      0,
      books.findIndex((book) => book.id === defaultBook),
    ),
  );
  const [open, setOpen] = useState(false);
  const goal = useRef({ active, open, yaw: 0, pitch: 0 });
  const pick = useRef<((x: number, y: number) => number) | null>(null);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const build: StageBuild = async (view) => {
    const { kit, renderer, host } = view;
    await document.fonts?.ready;
    const font = getComputedStyle(host).fontFamily;
    const scene = new kit.Scene();
    const camera = new kit.PerspectiveCamera(30, 1, 1, 40);
    scene.add(new kit.HemisphereLight(0xffffff, 0x8a8a8a, 2.4));
    const lamp = new kit.DirectionalLight(0xffffff, 1.6);
    lamp.position.set(2.5, 4, 6);
    scene.add(lamp);
    const board = new kit.BoxGeometry(W, H, BOARD).translate(W / 2, 0, 0);
    const spine = new kit.BoxGeometry(BOARD, H, D + BOARD * 2);
    const block = new kit.BoxGeometry(W - 0.06, H - 0.08, D);
    const leaf = new kit.PlaneGeometry(W - 0.06, H - 0.08);
    const haze = sheet(128, 128);
    const blur = haze.pen.createRadialGradient(64, 64, 4, 64, 64, 64);
    blur.addColorStop(0, 'black');
    blur.addColorStop(1, 'transparent');
    haze.pen.fillStyle = blur;
    haze.pen.fillRect(0, 0, 128, 128);
    const shadow = new kit.MeshBasicMaterial({
      map: new kit.CanvasTexture(haze.canvas),
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
    });
    const floor = new kit.PlaneGeometry(2.4, 1.1).rotateX(-Math.PI / 2);
    const paper = new kit.MeshLambertMaterial({ color: 0xf4f0e6 });
    const picture = (source: HTMLCanvasElement) => {
      const texture = new kit.CanvasTexture(source);
      texture.colorSpace = kit.SRGBColorSpace;
      texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      return texture;
    };
    const shelf = books.map((book, index) => {
      const cloth = new kit.MeshLambertMaterial({ color: view.colour(book.colour) });
      const tone = view.colour(book.colour);
      const bright = tone.r * 0.21 + tone.g * 0.72 + tone.b * 0.07 > 0.3;
      const ink = book.ink ?? (bright ? 'black' : 'white');
      const face = new kit.MeshLambertMaterial({ map: picture(drawCover(book, font, ink)) });
      const back = new kit.MeshLambertMaterial({ map: picture(drawSpine(book, font, ink)) });
      const first = new kit.MeshLambertMaterial({ map: picture(drawPage(book, font)) });
      if (book.cover) {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.onload = () => {
          const texture = new kit.Texture(image);
          texture.colorSpace = kit.SRGBColorSpace;
          texture.needsUpdate = true;
          face.map?.dispose();
          face.map = texture;
          view.wake();
        };
        image.src = book.cover;
      }
      const group = new kit.Group();
      const lid = new kit.Group();
      lid.position.set(-W / 2, 0, D / 2 + BOARD / 2);
      lid.add(new kit.Mesh(board, [cloth, cloth, cloth, cloth, face, paper]));
      const rear = new kit.Mesh(board, cloth);
      rear.position.set(-W / 2, 0, -D / 2 - BOARD / 2);
      const side = new kit.Mesh(spine, [cloth, back, cloth, cloth, cloth, cloth]);
      side.position.x = -W / 2 - BOARD / 2 + 0.004;
      const pages = new kit.Mesh(block, paper);
      const top = new kit.Mesh(leaf, first);
      top.position.z = D / 2 + 0.002;
      group.add(lid, rear, side, pages, top);
      group.traverse((item) => {
        item.userData.index = index;
      });
      const shade = new kit.Mesh(floor, shadow);
      shade.position.y = -H / 2 - 0.16;
      scene.add(group, shade);
      return { group, lid, shade, at: index - goal.current.active, open: 0, yaw: 0, pitch: 0 };
    });
    const ray = new kit.Raycaster();
    const point = new kit.Vector2();
    const place = (book: (typeof shelf)[number]) => {
      const side = limit(book.at, -1, 1);
      const beyond = book.at - side;
      const out = Math.abs(side);
      const group: Group = book.group;
      group.position.set(
        side * 1.95 + beyond * 1.15 + book.open * 0.62,
        0,
        0.7 - out * 1.7 - Math.abs(beyond) * 0.7,
      );
      group.rotation.set(book.pitch, 0.42 - side * 0.72 + book.yaw - book.open * 0.32, 0);
      group.visible = Math.abs(book.at) < 3.6;
      book.lid.rotation.y = -book.open * 2.35;
      const shade: Mesh = book.shade;
      shade.position.x = group.position.x;
      shade.position.z = group.position.z;
      shade.visible = group.visible;
    };
    shelf.forEach(place);
    pick.current = (x, y) => {
      camera.updateMatrixWorld();
      ray.setFromCamera(point.set(x, y), camera);
      const hit = ray.intersectObjects(
        shelf.map((book) => book.group),
        true,
      )[0];
      return hit ? (hit.object.userData.index as number) : -1;
    };

    return {
      scene,
      camera,
      resize(width, height) {
        camera.aspect = width / height;
        const half = Math.tan((camera.fov * Math.PI) / 360);
        const away = Math.max(1.42 / half, 1.55 / (half * camera.aspect));
        camera.position.set(0, 0.35, away + 0.9);
        camera.lookAt(0, -0.06, 0);
        camera.updateProjectionMatrix();
      },
      frame(delta) {
        const aim = goal.current;
        let left = 0;
        const ease = view.still ? 1 : 1 - Math.exp(-delta * 7);
        const quick = view.still ? 1 : 1 - Math.exp(-delta * 12);
        shelf.forEach((book, index) => {
          const mine = index === aim.active;
          const goals = {
            at: index - aim.active,
            open: mine && aim.open ? 1 : 0,
            yaw: mine ? aim.yaw : 0,
            pitch: mine ? aim.pitch : 0,
          };
          left += Math.abs(goals.at - book.at) + Math.abs(goals.open - book.open);
          left += Math.abs(goals.yaw - book.yaw) + Math.abs(goals.pitch - book.pitch);
          book.at += (goals.at - book.at) * ease;
          book.open += (goals.open - book.open) * ease;
          book.yaw += (goals.yaw - book.yaw) * quick;
          book.pitch += (goals.pitch - book.pitch) * quick;
          place(book);
        });
        return left > 0.001;
      },
      dispose() {
        pick.current = null;
      },
    };
  };

  const { state, wake } = useThreeStage(canvas, build, {
    still,
    version: books.map((book) => `${book.id}${book.colour}${book.cover ?? ''}`).join(' '),
  });

  // biome-ignore lint/correctness/useExhaustiveDependencies: The drawing follows these two.
  useEffect(wake, [active, open, wake]);

  const show = (index: number, wide = false) => {
    const next = limit(index, 0, books.length - 1);
    if (next !== goal.current.active) onBookChange?.(books[next]?.id ?? '');
    goal.current = { active: next, open: wide, yaw: 0, pitch: 0 };
    setActive(next);
    setOpen(wide);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && open) show(active);
    else if (event.key === 'ArrowRight') show(active + 1);
    else if (event.key === 'ArrowLeft') show(active - 1);
    else return;
    event.preventDefault();
  };
  const onMove = (event: PointerEvent) => {
    const from = drag.current;
    if (!from) return;
    const x = event.clientX - from.x;
    const y = event.clientY - from.y;
    if (!from.moved && Math.hypot(x, y) < 6) return;
    from.moved = true;
    goal.current.yaw = limit(x * 0.012, -3.2, 3.2);
    goal.current.pitch = limit(y * 0.006, -0.5, 0.5);
    wake();
  };
  const onUp = (event: PointerEvent<HTMLDivElement>) => {
    const from = drag.current;
    drag.current = null;
    if (!from) return;
    goal.current.yaw = 0;
    goal.current.pitch = 0;
    wake();
    if (from.moved || event.type === 'pointercancel') return;
    const box = event.currentTarget.getBoundingClientRect();
    const hit = pick.current?.(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      1 - ((event.clientY - box.top) / box.height) * 2,
    );
    if (hit === undefined || hit < 0) return;
    show(hit, hit === active ? !open : false);
  };

  const book = books[active];
  if (!book) return null;
  return (
    // biome-ignore lint/a11y/noNoninteractiveElementInteractions: The buttons inside take the arrow keys too.
    <section
      data-slot="book-showcase"
      data-state={state}
      aria-label={label}
      {...props}
      onKeyDown={onKeyDown}
      className={cn('w-full max-w-3xl', className)}
    >
      <div
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, y: event.clientY, moved: false };
        }}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="relative h-80 cursor-pointer touch-pan-y select-none sm:h-96"
      >
        {state === 'failed' ? (
          <span
            aria-hidden="true"
            className="absolute inset-0 m-auto flex h-64 w-44 flex-col justify-between rounded-lg border bg-card p-5 text-card-foreground"
          >
            <span className="font-bold text-xl leading-tight">{book.title}</span>
            <span className="text-muted-foreground text-sm">{book.author}</span>
          </span>
        ) : null}
        <canvas
          ref={canvas}
          className={cn(
            'size-full transition-opacity duration-500 motion-reduce:transition-none',
            state === 'ready' ? 'opacity-100' : 'opacity-0',
          )}
        />
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <button
          type="button"
          className={cn(round, 'disabled:opacity-40')}
          aria-label="Previous book"
          disabled={active === 0}
          onClick={() => show(active - 1)}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <div aria-live="polite" className="min-w-0 text-center">
          <p className="truncate font-semibold">{book.title}</p>
          <p className="truncate text-muted-foreground text-sm">{book.author}</p>
        </div>
        <button
          type="button"
          className={cn(round, 'disabled:opacity-40')}
          aria-label="Next book"
          disabled={active === books.length - 1}
          onClick={() => show(active + 1)}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <div className="mt-3 flex flex-col items-center gap-3">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => show(active, !open)}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 font-medium text-primary-foreground text-sm outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97] motion-reduce:transform-none [&_svg]:size-4"
        >
          {open ? <X aria-hidden="true" /> : <BookOpen aria-hidden="true" />}
          {open ? 'Close the book' : 'Open the book'}
        </button>
        {open && (book.about || book.chapters?.length) ? (
          <div className="max-w-md text-center text-muted-foreground text-sm">
            {book.about ? <p>{book.about}</p> : null}
            {book.chapters?.length ? (
              <ol className="mt-1 flex flex-wrap justify-center gap-x-3">
                {book.chapters.map((chapter) => (
                  <li key={chapter}>{chapter}</li>
                ))}
              </ol>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
