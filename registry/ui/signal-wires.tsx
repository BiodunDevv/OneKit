'use client';

import { useReducedMotion } from 'motion/react';
import {
  type ComponentPropsWithRef,
  Fragment,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { clamp } from '@/registry/lib/color';
import { useMessages } from '@/registry/lib/messages';
import { cn } from '@/registry/lib/utils';

export const signalWiresMessages = {
  label: 'Diagram',
  move: '{name}. Move with the arrow keys',
  connect: 'Connect {from} to {to}',
  disconnect: 'Disconnect {from} from {to}',
};

export type SignalWiresMessages = typeof signalWiresMessages;

export interface SignalPoint {
  x: number;
  y: number;
}

export interface SignalNode extends SignalPoint {
  id: string;
  label: string;
  icon?: ReactNode;
  children?: ReactNode;
}

export interface SignalWire {
  from: string;
  to: string;
  connected?: boolean;
}

export interface SignalWiresProps extends Omit<ComponentPropsWithRef<'section'>, 'children'> {
  nodes: readonly SignalNode[];
  wires: readonly SignalWire[];
  run?: number;
  speed?: number;
  movable?: boolean;
  pluggable?: boolean;
  onReach?: (id: string) => void;
  onMove?: (id: string, place: SignalPoint) => void;
  onConnectedChange?: (from: string, to: string, connected: boolean) => void;
  labels?: Partial<SignalWiresMessages>;
}

interface Size {
  width: number;
  height: number;
}

const NARROW = 512;
const SNAP = 26;
const STUB = 30;
const CARD: Size = { width: 176, height: 120 };
const useBrowserLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const styles = `
.ok-pulse{stroke-dasharray:var(--len) 400px;stroke-dashoffset:var(--len);animation:ok-pulse var(--hop) cubic-bezier(.45,.05,.55,.95) var(--wait) both}
@keyframes ok-pulse{to{stroke-dashoffset:calc(var(--len) - 130px)}}
`;

const trail = [
  { len: 30, width: 9, opacity: 0.16 },
  { len: 22, width: 5, opacity: 0.35 },
  { len: 13, width: 2.5, opacity: 1 },
];

export function signalOrder(nodes: readonly { id: string }[], wires: readonly SignalWire[]) {
  const live = wires.filter((wire) => wire.connected !== false);
  const fed = new Set(wires.map((wire) => wire.to));
  const order = new Map<string, number>();
  let wave = nodes.filter((node) => !fed.has(node.id)).map((node) => node.id);
  for (let step = 0; wave.length; step++) {
    for (const id of wave) order.set(id, step);
    wave = [
      ...new Set(live.filter((wire) => wave.includes(wire.from)).map((wire) => wire.to)),
    ].filter((id) => !order.has(id));
  }
  return order;
}

function curve(start: SignalPoint, end: SignalPoint, down: boolean) {
  const gap = down ? end.y - start.y : end.x - start.x;
  const reach = Math.sign(gap || 1) * clamp(Math.abs(gap) * 0.6, 18, 140);
  const [ax, ay, bx, by] = down
    ? [start.x, start.y + reach, end.x, end.y - reach]
    : [start.x + reach, start.y, end.x - reach, end.y];
  return `M${start.x} ${start.y}C${ax} ${ay} ${bx} ${by} ${end.x} ${end.y}`;
}

export function SignalWires({
  nodes,
  wires,
  run = 0,
  speed = 900,
  movable = true,
  pluggable = false,
  onReach,
  onMove,
  onConnectedChange,
  labels,
  className,
  ...props
}: SignalWiresProps) {
  const say = useMessages('signalWires', signalWiresMessages, labels);
  const still = useReducedMotion() ?? false;
  const panel = useRef<HTMLDivElement>(null);
  const cards = useRef(new Map<string, HTMLElement>());
  const [size, setSize] = useState<Size>({ width: 720, height: 384 });
  const [sizes, setSizes] = useState<Record<string, Size>>({});
  const [moved, setMoved] = useState<Record<string, SignalPoint>>({});
  const [plugs, setPlugs] = useState<Record<string, boolean>>({});
  const [loose, setLoose] = useState<{ key: string; tip: SignalPoint }>();
  const [reached, setReached] = useState<ReadonlySet<string>>(new Set());
  const pulling = useRef<{ key: string; from: SignalPoint; far: boolean } | null>(null);
  const dragging = useRef<{ id: string; from: SignalPoint; start: SignalPoint } | null>(null);
  const tell = useRef(onReach);
  useEffect(() => {
    tell.current = onReach;
  });

  const ids = nodes.map((node) => node.id).join('|');
  useBrowserLayout(() => {
    const element = panel.current;
    if (!element || !ids) return;
    const measure = () => {
      const box = { width: element.clientWidth, height: element.clientHeight };
      if (box.width && box.height) setSize(box);
      const next: Record<string, Size> = {};
      for (const [id, card] of cards.current)
        if (card.offsetWidth) next[id] = { width: card.offsetWidth, height: card.offsetHeight };
      setSizes(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    for (const card of cards.current.values()) observer.observe(card);
    return () => observer.disconnect();
  }, [ids]);

  const down = size.width < NARROW;
  const links = wires.map((wire) => {
    const key = `${wire.from}:${wire.to}`;
    return { ...wire, key, connected: wire.connected ?? plugs[key] ?? true };
  });
  const order = signalOrder(nodes, links);
  const plan = nodes.flatMap(({ id }) => (order.has(id) ? [`${id}=${order.get(id)}`] : [])).join();

  useEffect(() => {
    setReached(new Set());
    if (!run) return;
    const arrive = (id: string) => {
      setReached((before) => new Set(before).add(id));
      tell.current?.(id);
    };
    const timers = plan.split(',').map((entry) => {
      const cut = entry.lastIndexOf('=');
      const id = entry.slice(0, cut);
      const step = Number(entry.slice(cut + 1));
      return setTimeout(() => arrive(id), still ? 0 : step * speed * 0.86);
    });
    return () => timers.forEach(clearTimeout);
  }, [run, plan, speed, still]);

  const placeOf = (node: SignalNode): SignalPoint => {
    const at = moved[node.id] ?? node;
    const { width, height } = sizes[node.id] ?? CARD;
    const [x, y] = down ? [at.y, at.x] : [at.x, at.y];
    const fit = (part: number, whole: number, card: number) =>
      clamp((part / 100) * whole, card / 2 + 4, Math.max(card / 2 + 4, whole - card / 2 - 4));
    return { x: fit(x, size.width, width), y: fit(y, size.height, height) };
  };

  const moveTo = (id: string, { x, y }: SignalPoint) => {
    const part = (value: number, whole: number) =>
      Math.round(clamp((value / whole) * 100, 0, 100) * 10) / 10;
    const at = { x: part(x, size.width), y: part(y, size.height) };
    const next = down ? { x: at.y, y: at.x } : at;
    setMoved((before) => ({ ...before, [id]: next }));
    onMove?.(id, next);
  };

  const inside = (event: PointerEvent): SignalPoint => {
    const box = panel.current?.getBoundingClientRect();
    return {
      x: clamp(event.clientX - (box?.left ?? 0), 0, size.width),
      y: clamp(event.clientY - (box?.top ?? 0), 0, size.height),
    };
  };

  const routes = links.flatMap((wire) => {
    const from = nodes.find((node) => node.id === wire.from);
    const to = nodes.find((node) => node.id === wire.to);
    if (!from || !to) return [];
    const a = placeOf(from);
    const b = placeOf(to);
    const one = sizes[from.id] ?? CARD;
    const two = sizes[to.id] ?? CARD;
    const way = down ? Math.sign(b.y - a.y || 1) : Math.sign(b.x - a.x || 1);
    const start = down
      ? { x: a.x, y: a.y + (one.height / 2) * way }
      : { x: a.x + (one.width / 2) * way, y: a.y };
    const end = down
      ? { x: b.x, y: b.y - (two.height / 2) * way }
      : { x: b.x - (two.width / 2) * way, y: b.y };
    const tip = loose?.key === wire.key ? loose.tip : undefined;
    const rest = down
      ? { x: start.x, y: start.y + STUB * way }
      : { x: start.x + STUB * way, y: start.y };
    const plug = tip ?? (wire.connected ? end : rest);
    return [{ ...wire, from, to, start, end, tip, plug, path: curve(start, plug, down) }];
  });
  const near = (a: SignalPoint, b: SignalPoint) => Math.hypot(a.x - b.x, a.y - b.y);

  return (
    <section
      aria-label={say('label')}
      data-slot="signal-wires"
      {...props}
      className={cn('@container w-full text-foreground', className)}
    >
      <style href="ok-signal-wires" precedence="default">
        {styles}
      </style>
      <div ref={panel} className="relative isolate @lg:h-96 h-[38rem] w-full">
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${size.width} ${size.height}`}
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
          fill="none"
          strokeLinecap="round"
        >
          {routes.map(({ key, path, connected, tip, from }) =>
            connected || tip || pluggable ? (
              <g key={key} data-wire={key}>
                <path d={path} strokeWidth="6" className="stroke-card" />
                <path d={path} strokeWidth="2" className="stroke-muted-foreground/45" />
                {run && connected && !tip && !still && order.has(from.id)
                  ? trail.map(({ len, width, opacity }) => (
                      <path
                        key={`${run}-${len}`}
                        d={path}
                        pathLength={100}
                        strokeWidth={width}
                        opacity={opacity}
                        className="ok-pulse stroke-primary"
                        style={{
                          ['--len' as string]: `${len}px`,
                          ['--hop' as string]: `${speed}ms`,
                          ['--wait' as string]: `${(order.get(from.id) ?? 0) * speed * 0.86}ms`,
                        }}
                      />
                    ))
                  : null}
              </g>
            ) : null,
          )}
        </svg>

        {nodes.map((node) => {
          const at = placeOf(node);
          const lit = reached.has(node.id);
          return (
            <div
              key={node.id}
              ref={(element) => {
                if (element) cards.current.set(node.id, element);
                else cards.current.delete(node.id);
              }}
              data-node={node.id}
              data-lit={lit || undefined}
              className={cn(
                'group/node absolute top-0 left-0 w-[58%] max-w-60 @lg:w-[27%] rounded-2xl border bg-card text-card-foreground shadow-sm transition-[border-color,box-shadow] duration-300',
                'data-lit:border-primary data-lit:shadow-[0_0_0_3px_color-mix(in_oklab,var(--primary)_16%,transparent)]',
              )}
              style={{ transform: `translate(${at.x}px,${at.y}px) translate(-50%,-50%)` }}
            >
              <button
                type="button"
                disabled={!movable}
                aria-label={movable ? say('move', { name: node.label }) : undefined}
                onKeyDown={(event) => {
                  const step = event.shiftKey ? 24 : 8;
                  const by = {
                    ArrowLeft: [-step, 0],
                    ArrowRight: [step, 0],
                    ArrowUp: [0, -step],
                    ArrowDown: [0, step],
                  }[event.key];
                  if (!by) return;
                  event.preventDefault();
                  moveTo(node.id, { x: at.x + (by[0] ?? 0), y: at.y + (by[1] ?? 0) });
                }}
                onPointerDown={(event) => {
                  if (!event.isPrimary || event.button) return;
                  event.currentTarget.setPointerCapture(event.pointerId);
                  dragging.current = { id: node.id, from: at, start: inside(event) };
                }}
                onPointerMove={(event) => {
                  const drag = dragging.current;
                  if (drag?.id !== node.id) return;
                  const now = inside(event);
                  moveTo(node.id, {
                    x: drag.from.x + now.x - drag.start.x,
                    y: drag.from.y + now.y - drag.start.y,
                  });
                }}
                onLostPointerCapture={() => {
                  dragging.current = null;
                }}
                className="flex min-h-10 w-full touch-none items-center gap-2 rounded-2xl px-3 text-start font-medium text-sm enabled:cursor-grab enabled:active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-ring"
              >
                {node.icon ? (
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-muted-foreground transition-colors duration-300 group-data-lit/node:text-primary [&_svg]:size-4"
                  >
                    {node.icon}
                  </span>
                ) : null}
                <span className="truncate">{node.label}</span>
              </button>
              {node.children ? (
                <div className="border-t px-3 py-2.5 text-sm">{node.children}</div>
              ) : null}
            </div>
          );
        })}

        {routes.map(({ key, from, to, start, end, tip, plug, connected }) => {
          const snapped = tip && near(tip, end) < SNAP;
          const set = (next: boolean) => {
            setPlugs((before) => ({ ...before, [key]: next }));
            if (next !== connected) onConnectedChange?.(from.id, to.id, next);
          };
          const dot =
            'pointer-events-none absolute top-0 left-0 size-2.5 rounded-full border-2 bg-background transition-[border-color,box-shadow]';
          const put = (at: SignalPoint) => ({
            transform: `translate(${at.x}px,${at.y}px) translate(-50%,-50%)`,
          });
          return (
            <Fragment key={key}>
              <span
                aria-hidden="true"
                className={cn(dot, connected ? 'border-primary' : 'border-muted-foreground')}
                style={put(start)}
              />
              <span
                aria-hidden="true"
                className={cn(
                  dot,
                  connected && !tip ? 'border-primary' : 'border-muted-foreground',
                  snapped &&
                    'border-primary shadow-[0_0_0_6px_color-mix(in_oklab,var(--primary)_24%,transparent)]',
                )}
                style={put(end)}
              />
              {pluggable ? (
                <button
                  type="button"
                  aria-label={say(connected ? 'disconnect' : 'connect', {
                    from: from.label,
                    to: to.label,
                  })}
                  onClick={(event) => {
                    if (event.detail === 0) set(!connected);
                  }}
                  onPointerDown={(event) => {
                    if (!event.isPrimary || event.button) return;
                    event.currentTarget.setPointerCapture(event.pointerId);
                    pulling.current = { key, from: inside(event), far: false };
                  }}
                  onPointerMove={(event) => {
                    const pull = pulling.current;
                    if (pull?.key !== key) return;
                    const now = inside(event);
                    if (!pull.far && near(now, pull.from) < 5) return;
                    pull.far = true;
                    setLoose({ key, tip: near(now, end) < SNAP / 2 ? end : now });
                  }}
                  onPointerUp={(event) => {
                    const pull = pulling.current;
                    pulling.current = null;
                    setLoose(undefined);
                    if (pull?.key !== key) return;
                    set(pull.far ? near(inside(event), end) < SNAP : !connected);
                  }}
                  onLostPointerCapture={() => {
                    pulling.current = null;
                    setLoose(undefined);
                  }}
                  className="group/plug absolute top-0 left-0 grid size-10 cursor-grab touch-none place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-ring active:cursor-grabbing"
                  style={put(plug)}
                >
                  <span
                    className={cn(
                      'size-3.5 rounded-full border-2 border-primary transition-[scale,background-color] group-hover/plug:scale-125 motion-reduce:transition-none',
                      connected || tip ? 'bg-primary' : 'bg-background',
                    )}
                  />
                </button>
              ) : null}
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
