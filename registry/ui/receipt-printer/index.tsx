'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  type CSSProperties,
  memo,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { EASE_OUT, SPRING_SWAP } from '@/lib/ease';
import { cn } from '@/lib/utils';
import { useMessages } from '@/registry/lib/i18n';
import { useSound } from '@/registry/lib/sound';
import { defineSound } from '@/registry/lib/sounds/engine';
import { capturePointer, TOUCH_GESTURE_CLASS } from '@/registry/lib/touch';
import { useHydratedReducedMotion } from '@/registry/lib/use-hydrated';
import { PaperStrip, SLICE, TAIL } from './paper-strip';

export const receiptPrinterMessages = {
  receipt: 'Receipt',
  idle: 'Ready',
  printing: 'Printing',
  printed: 'Printed',
  print: 'Print',
  tear: 'Tear off',
};

export type ReceiptPrinterMessages = typeof receiptPrinterMessages;

export interface ReceiptPrinterProps {
  printed: boolean;
  onPrint?: () => void;
  onTear?: () => void;
  onPrinted?: () => void;
  children: ReactNode;
  stamp?: ReactNode;
  duration?: number;
  sound?: boolean;
  labels?: Partial<ReceiptPrinterMessages>;
  className?: string;
  paperClassName?: string;
}

export interface ReceiptRowProps {
  label: ReactNode;
  value?: ReactNode;
  className?: string;
}

export interface ReceiptBarcodeProps {
  value: string;
  className?: string;
}

type Phase = 'idle' | 'printing' | 'ready' | 'retracting' | 'torn';

const RETRACT = 0.55;
const TIP = 13;
const LINE = 26;
const RHYTHM = 0.6;
const REDUCED = 200;
const AUTO_PULL = 0.46;
const STAMP_AT = 0.3;
const STAMP_FALL = 0.14;
const REST_LOW = 35;
const BODY_SPRING = 420;
const BODY_DAMPING = 17;
const DEPTH = 900;
const OVERLAP = 5;
const TEETH = 30;
const TOOTH = 4;
const BARS = 12;
const BAR_OFF = 0.2;
const ROLL_LINE = 7;
const SCRAPS = 18;
const GLOW = 30;
const HEAD_FADE = 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)';

const feedSound = defineSound({
  name: 'Receipt feed',
  duration: 0.1,
  vary: 0.06,
  room: 0.05,
  build: (v) => {
    v.noise({ freq: 1300, to: 1900, q: 1.2, attack: 0.02, decay: 0.07, gain: 0.26 });
  },
});

const ripSound = defineSound({
  name: 'Receipt rip',
  duration: 0.12,
  vary: 0.12,
  room: 0.08,
  build: (v) => {
    v.noise({ freq: 2600, to: 4800, q: 0.7, attack: 0.006, decay: 0.09, gain: 0.45 });
    for (let i = 0; i < 4; i++)
      v.click({ freq: 3200 + i * 420, q: 1.5, at: i * 0.014, decay: 0.006, gain: 0.3 });
  },
});

const stampSound = defineSound({
  name: 'Receipt stamp',
  duration: 0.16,
  vary: 0.04,
  room: 0.1,
  build: (v) => {
    v.tone({ freq: 170, to: 75, decay: 0.11, gain: 0.7 });
    v.noise({ freq: 700, to: 300, q: 0.8, decay: 0.04, gain: 0.4 });
  },
});

const cut = (edge: 'top' | 'bottom') => {
  const points = Array.from({ length: TEETH * 2 + 1 }, (_, i) => {
    const deep = i % 2 === 0;
    const x = `${(i / (TEETH * 2)) * 100}%`;
    if (edge === 'top') return `${x} ${deep ? TOOTH : 0}px`;
    return `${x} ${deep ? `calc(100% - ${TOOTH}px)` : '100%'}`;
  });
  const rest = edge === 'top' ? ['100% 100%', '0% 100%'] : ['100% 0%', '0% 0%'];
  return `polygon(${[...points, ...rest].join(', ')})`;
};
const CUT_TOP = cut('top');
const CUT_BOTTOM = cut('bottom');

const PAPER_INK = {
  '--foreground': 'var(--paper-ink)',
  '--muted-foreground': 'color-mix(in oklab, var(--paper-ink) 68%, var(--paper))',
  '--border': 'color-mix(in oklab, var(--paper-ink) 24%, var(--paper))',
  backgroundColor: 'var(--paper)',
  color: 'var(--paper-ink)',
} as CSSProperties;

export function ReceiptRow({ label, value, className }: ReceiptRowProps) {
  return (
    <div className={cn('flex items-baseline justify-between gap-4', className)}>
      <span className="min-w-0">{label}</span>
      {value === undefined ? null : <span className="shrink-0 tabular-nums">{value}</span>}
    </div>
  );
}

export function ReceiptRule({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('border-border border-t border-dashed', className)} />
  );
}

export function ReceiptBarcode({ value, className }: ReceiptBarcodeProps) {
  const stops: string[] = [];
  let at = 0;
  for (const [i, char] of Array.from(value.repeat(Math.ceil(26 / Math.max(1, value.length))))
    .slice(0, 26)
    .entries()) {
    const code = char.charCodeAt(0) * 7 + i * 13;
    const bar = 1 + (code % 3);
    const gap = 1 + ((code >> 2) % 3);
    stops.push(
      `currentColor ${at}px ${at + bar}px`,
      `transparent ${at + bar}px ${at + bar + gap}px`,
    );
    at += bar + gap;
  }
  return (
    <div className={cn('flex flex-col items-center gap-1', className)}>
      <div
        aria-hidden="true"
        className="h-9"
        style={{ width: at, background: `linear-gradient(90deg, ${stops.join(', ')})` }}
      />
      <span className="text-[10px] text-muted-foreground leading-4 tracking-[0.2em]">{value}</span>
    </div>
  );
}

const sheetClass = (className?: string) =>
  cn('flex flex-col gap-1.5 px-5 pt-8 pb-6 font-mono text-xs leading-5', className);

function Stamp({ children }: { children: ReactNode }) {
  return (
    <span
      className={cn(
        'absolute top-[63%] left-1/2 -ml-12 w-23 -rotate-12 rounded-lg border-[3px] border-current p-[3px] text-center font-bold font-sans text-base uppercase leading-none tracking-widest',
        'scale-[2.4] opacity-0 group-data-[stamped]/paper:scale-100 group-data-[stamped]/paper:opacity-90',
        'motion-safe:group-data-[stamped]/paper:transition-[scale,opacity] motion-reduce:scale-100',
      )}
      style={{
        color: 'var(--stamp)',
        transitionDuration: `${STAMP_FALL * 1000}ms`,
        transitionTimingFunction: 'ease-in',
      }}
    >
      <span className="block rounded-[4px] border border-current py-1.5 pl-[0.1em]">
        {children}
      </span>
    </span>
  );
}

const Slices = memo(function Slices({
  count,
  className,
  stamp,
  children,
}: {
  count: number;
  className?: string;
  stamp?: ReactNode;
  children: ReactNode;
}) {
  return Array.from({ length: count }, (_, i) => (
    <div
      // biome-ignore lint/suspicious/noArrayIndexKey: a slice is its position
      key={i}
      className="absolute inset-x-0 top-0 origin-top overflow-hidden will-change-transform"
      style={{
        height: i === count - 1 ? SLICE : SLICE + OVERLAP,
        clipPath: i === 0 ? CUT_TOP : i === count - 1 ? CUT_BOTTOM : undefined,
      }}
    >
      <div
        className={cn('absolute inset-x-0', sheetClass(className))}
        style={{ ...PAPER_INK, top: -i * SLICE, height: count * SLICE }}
      >
        {children}
        {stamp ? <Stamp>{stamp}</Stamp> : null}
      </div>
      <div
        className="absolute inset-0 opacity-0"
        style={{ background: `linear-gradient(black, transparent ${SLICE}px)` }}
      />
      <div
        className="absolute inset-0 opacity-0"
        style={{ background: `linear-gradient(transparent, black ${SLICE}px)` }}
      />
    </div>
  ));
});

const shade = (tilt: number) =>
  Math.max(0.03, Math.min(0.5, 0.035 + 0.13 * tilt + 0.3 * (1 - Math.cos(tilt))));

interface Scrap {
  x: number;
  y: number;
  vx: number;
  vy: number;
  turn: number;
  spin: number;
  age: number;
}

interface Sprung {
  at: number;
  speed: number;
}

const settle = (value: Sprung, to: number, stiff: number, damp: number, delta: number) => {
  for (let i = 0; i < 4; i++) {
    value.speed += (stiff * (to - value.at) - damp * value.speed) * (delta / 4);
    value.at += value.speed * (delta / 4);
  }
  return Math.abs(to - value.at) > 0.02 || Math.abs(value.speed) > 0.05;
};

export function ReceiptPrinter({
  printed,
  onPrint,
  onTear,
  onPrinted,
  children,
  stamp,
  duration = 2.2,
  sound = false,
  labels,
  className,
  paperClassName,
}: ReceiptPrinterProps) {
  const t = useMessages('ReceiptPrinter', receiptPrinterMessages, labels);
  const reduce = useReducedMotion() ?? false;
  const still = useHydratedReducedMotion();
  const playFeed = useSound(feedSound, { enabled: sound, volume: 0.5 });
  const playRip = useSound(ripSound, { enabled: sound });
  const playStamp = useSound(stampSound, { enabled: sound });

  const [phase, setPhase] = useState<Phase>(printed ? 'ready' : 'idle');
  const phaseRef = useRef(phase);
  const go = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);
  const [stamped, setStamped] = useState(printed);
  const [count, setCount] = useState(0);
  const [startsLow] = useState(!printed);
  const bends = count > 0 && !still;

  const groupRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const scrapsRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);
  const rollRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const paper = useRef<PaperStrip | null>(null);
  const body = useRef({
    y: { at: 0, speed: 0 },
    lean: { at: 0, speed: 0 },
    low: { at: printed ? 0 : 1, speed: 0 },
  });
  const scraps = useRef<Scrap[]>([]);
  const frame = useRef(0);
  const last = useRef(0);
  const clock = useRef(0);
  const from = useRef(0);
  const heard = useRef(0);
  const stamping = useRef(printed ? 2 : 0);
  const auto = useRef<number | null>(null);
  const again = useRef(false);

  const live = useRef({ onTear, onPrinted, duration, hasStamp: Boolean(stamp) });
  useLayoutEffect(() => {
    live.current = { onTear, onPrinted, duration, hasStamp: Boolean(stamp) };
  });

  const draw = useCallback(() => {
    const p = paper.current;
    const strip = stripRef.current;
    const clip = clipRef.current;
    const shadow = shadowRef.current;
    if (!p || !strip || !clip || !shadow) return;
    const held = p.mode === 'held';
    clip.style.visibility = p.out > 0 ? 'visible' : 'hidden';
    clip.style.clipPath = held ? 'inset(0 -100vw -100vh -100vw)' : 'none';
    const attached = 1 - p.freed;
    const pivot = (-p.ripSide * p.width) / 2;
    strip.style.opacity = String(p.opacity);
    strip.style.transformOrigin = `calc(50% + ${pivot}px) 0`;
    strip.style.transform = `translate(${p.offsetX}px, ${p.offsetY}px) rotate(${p.hinge}rad)`;
    for (let i = 0; i < p.count; i++) {
      const slice = strip.children[i] as HTMLElement | undefined;
      if (!slice) return;
      slice.style.transform = `perspective(${DEPTH}px) translate3d(${p.x[i]}px, ${p.y[i]}px, ${p.z[i]}px) rotateZ(${p.turn[i]}rad) rotateX(${p.tilt[i]}rad)`;
      const before = p.tilt[Math.max(0, i - 1)]!;
      const after = p.tilt[Math.min(p.count - 1, i + 1)]!;
      const lip = 0.3 * attached * Math.exp(-Math.max(0, p.y[i]!) / 9);
      const lipEnd = 0.3 * attached * Math.exp(-Math.max(0, p.y[i]! + SLICE) / 9);
      (slice.children[1] as HTMLElement).style.opacity = String(
        shade((before + p.tilt[i]!) / 2) + lip,
      );
      (slice.children[2] as HTMLElement).style.opacity = String(
        shade((after + p.tilt[i]!) / 2) + lipEnd,
      );
    }
    const end = p.count - 1;
    const seen = (i: number, y: number) => (y * DEPTH) / (DEPTH - p.z[i]!);
    const top = held ? 0 : seen(0, p.y[0]!);
    const reach = Math.max(0, seen(end, p.y[end]! + SLICE) - top);
    const lift = 4 + p.freed * 6;
    shadow.style.opacity = String(p.opacity * (1 - p.freed * 0.35));
    shadow.style.transform = `translate(${p.offsetX + p.x[0]! + lift * 0.5}px, ${p.offsetY + top + lift}px) rotate(${p.turn[end]! * 0.8 + p.hinge}rad) scaleY(${reach / (p.count * SLICE)})`;

    const { y, lean, low } = body.current;
    if (groupRef.current) {
      groupRef.current.style.translate = `0 ${low.at * REST_LOW}%`;
      groupRef.current.style.transform = `translateY(${y.at}px) rotate(${lean.at}deg)`;
    }
    if (rollRef.current)
      rollRef.current.style.transform = `translateY(${held ? p.out % ROLL_LINE : 0}px)`;
    const done = held ? (p.out - TIP) / (p.length - TIP) : 0;
    const bars = barsRef.current;
    for (let i = 0; bars && i < BARS; i++) {
      const lit = Math.max(0, Math.min(1, done * BARS - i));
      (bars.children[i] as HTMLElement).style.opacity = String(BAR_OFF + (1 - BAR_OFF) * lit);
    }
    const heat = 0.5 - 0.5 * Math.sin((p.out / LINE) * Math.PI * 2);
    if (headRef.current) headRef.current.style.opacity = String(0.45 + 0.55 * heat);
    if (glowRef.current) {
      glowRef.current.style.opacity = String(0.35 + 0.65 * heat);
      glowRef.current.style.transform = `scaleY(${Math.min(1, Math.max(0, p.out - TOOTH) / GLOW)})`;
    }

    const bits = scrapsRef.current;
    for (let i = 0; bits && i < SCRAPS; i++) {
      const bit = bits.children[i] as HTMLElement;
      const scrap = scraps.current[i];
      bit.style.opacity = scrap ? String(Math.max(0, Math.min(1, (0.75 - scrap.age) * 4))) : '0';
      if (scrap) {
        bit.style.transform = `translate(${scrap.x}px, ${scrap.y}px) rotate(${scrap.turn}rad) rotateX(${scrap.turn * 1.7}rad)`;
      }
    }
  }, []);

  const start = useRef<() => void>(() => {});
  const wake = useCallback(() => {
    if (frame.current) return;
    last.current = performance.now();
    frame.current = requestAnimationFrame(() => start.current());
  }, []);

  const print = useCallback(() => {
    if (phaseRef.current === 'torn') {
      again.current = true;
      return;
    }
    clock.current = 0;
    heard.current = Math.floor((paper.current?.out ?? 0) / LINE);
    stamping.current = 0;
    setStamped(false);
    auto.current = null;
    go('printing');
    wake();
  }, [go, wake]);

  const empty = () => {
    const old = paper.current;
    if (old) paper.current = new PaperStrip(old.count, old.width);
    setStamped(false);
    go('idle');
    if (!again.current) return;
    again.current = false;
    print();
  };

  useLayoutEffect(() => {
    start.current = () => {
      frame.current = 0;
      const p = paper.current;
      if (!p) return;
      const now = performance.now();
      const delta = Math.min(0.05, (now - last.current) / 1000);
      last.current = now;
      clock.current += delta;
      let busy = false;
      const { y, lean, low } = body.current;

      if (phaseRef.current === 'printing') {
        busy = true;
        const pace =
          (p.length / Math.max(0.2, live.current.duration) / Math.sqrt(1 - RHYTHM * RHYTHM)) * 1.15;
        const ease = Math.min(1, 0.25 + clock.current * 5, 0.1 + (p.length - p.out) / 26);
        const speed = pace * ease * (1 - RHYTHM * Math.sin((p.out / LINE) * Math.PI * 2));
        p.out = Math.min(p.length, p.out + speed * delta);
        const line = Math.floor(p.out / LINE);
        if (line > heard.current) {
          heard.current = line;
          playFeed();
          p.puff(p.count - 1 - Math.floor(p.out / SLICE / 2), line % 2 ? 0.5 : -0.35);
          y.speed += 26;
          lean.speed += line % 2 ? 5 : -5;
        }
        if (p.length - p.out < 0.3) {
          p.out = p.length;
          clock.current = 0;
          go('ready');
          live.current.onPrinted?.();
        }
      } else if (phaseRef.current === 'retracting') {
        busy = true;
        const k = Math.min(1, clock.current / RETRACT);
        p.out = TIP + (from.current - TIP) * (1 - k * k * (3 - 2 * k));
        if (k === 1) {
          stamping.current = 0;
          setStamped(false);
          go('idle');
        }
      } else if (phaseRef.current === 'idle' && p.out < TIP) {
        busy = true;
        p.out = Math.min(TIP, p.out + 70 * delta);
      } else if (phaseRef.current === 'ready' && live.current.hasStamp && stamping.current < 2) {
        busy = true;
        if (stamping.current === 0 && clock.current > STAMP_AT) {
          stamping.current = 1;
          setStamped(true);
        } else if (stamping.current === 1 && clock.current > STAMP_AT + STAMP_FALL) {
          stamping.current = 2;
          playStamp();
          p.puff(Math.floor(p.count * 0.46), -5);
          y.speed += 110;
        }
      }

      const before = p.ripped;
      if (auto.current !== null) {
        busy = true;
        auto.current += delta;
        const k = Math.min(1, auto.current / AUTO_PULL);
        p.pull(44 * k, 150 * k * k);
        if (k === 1) {
          auto.current = null;
          letGo();
        }
      }
      rippedFrom(before);

      const moving = p.advance(delta);

      const tug = p.mode === 'held' ? p.pulling : null;
      const tugY = tug ? Math.max(-3, Math.min(7, tug.dy * 0.07)) : 0;
      const tugLean = tug ? Math.max(-2.2, Math.min(2.2, tug.dx * -0.035)) : 0;
      const showing = (p.out - TIP) / (p.length - TIP);
      const phaseNow = phaseRef.current;
      const lowTo =
        phaseNow === 'idle'
          ? 1
          : phaseNow === 'printing' || phaseNow === 'retracting'
            ? 1 - showing
            : 0;
      const springs = [
        settle(y, tugY, BODY_SPRING, BODY_DAMPING, delta),
        settle(lean, tugLean, BODY_SPRING, BODY_DAMPING, delta),
      ];
      settle(low, lowTo, 90, 19, delta);
      const rising = Math.abs(low.at - lowTo) > 0.0005;

      scraps.current = scraps.current.filter((scrap) => scrap.age < 0.75);
      for (const scrap of scraps.current) {
        scrap.age += delta;
        scrap.vy += 620 * delta;
        scrap.vx *= 1 - 1.6 * delta;
        scrap.x += scrap.vx * delta;
        scrap.y += scrap.vy * delta;
        scrap.turn += scrap.spin * delta;
      }

      if (p.mode === 'falling' && p.opacity <= 0) {
        busy = true;
        empty();
      }
      draw();
      if (busy || moving || rising || scraps.current.length > 0 || springs.some(Boolean)) {
        frame.current = requestAnimationFrame(() => start.current());
      }
    };
  });

  const rippedFrom = (before: number) => {
    const p = paper.current;
    if (!p || p.ripped === before) return;
    const steps = Math.floor(p.ripped * 7) - Math.floor(before * 7);
    if (steps > 0 || p.ripped === 1) {
      playRip({ volume: p.ripped === 1 ? 1 : 0.55, pitch: 0.9 + p.ripped * 0.25 });
      for (
        let i = 0;
        i < steps * 2 + (p.ripped === 1 ? 4 : 0) && scraps.current.length < SCRAPS;
        i++
      ) {
        const along = before + (p.ripped - before) * Math.random();
        scraps.current.push({
          x: p.ripSide * (p.width / 2 - along * p.width),
          y: 2,
          vx: (Math.random() - 0.5) * 190,
          vy: -30 - Math.random() * 110,
          turn: Math.random() * 6,
          spin: (Math.random() - 0.5) * 22,
          age: Math.random() * 0.15,
        });
      }
      body.current.y.speed -= 24;
    }
    if (p.mode === 'loose' && phaseRef.current === 'ready') {
      body.current.y.speed -= 150;
      body.current.lean.speed += p.ripSide * 40;
      go('torn');
    }
  };

  const letGo = () => {
    const p = paper.current;
    if (!p) return;
    p.release();
    if (p.mode === 'falling') live.current.onTear?.();
    wake();
  };

  useLayoutEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    const measure = () => {
      const next = Math.ceil(sheet.offsetHeight / SLICE);
      const width = sheet.offsetWidth;
      const old = paper.current;
      if (!next || (old?.count === next && old.width === width)) return;
      const strip = new PaperStrip(next, width);
      strip.rest(
        phaseRef.current === 'ready' || phaseRef.current === 'printing' ? strip.length : TIP,
      );
      paper.current = strip;
      setCount(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(sheet);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (bends && count) draw();
  }, [bends, count, draw]);

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    },
    [],
  );

  const was = useRef(printed);
  useEffect(() => {
    if (was.current === printed) return;
    was.current = printed;
    if (still) {
      go(printed ? 'ready' : 'idle');
      setStamped(printed);
      if (printed) live.current.onPrinted?.();
      return;
    }
    if (printed) {
      print();
      return;
    }
    again.current = false;
    if (phaseRef.current === 'torn' || phaseRef.current === 'idle') return;
    paper.current?.release();
    auto.current = null;
    from.current = paper.current?.out ?? 0;
    clock.current = 0;
    go('retracting');
    wake();
  }, [printed, still, print, go, wake]);

  const tear = () => {
    const p = paper.current;
    if (phaseRef.current !== 'ready' || auto.current !== null) return;
    if (still || !p) {
      go('idle');
      onTear?.();
      return;
    }
    p.hold(Math.floor(p.count * 0.7), 1);
    auto.current = 0;
    wake();
  };

  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const hover = useRef<{ x: number; at: number } | null>(null);
  const slotPoint = (event: PointerEvent<HTMLDivElement>) => {
    const box = clipRef.current?.getBoundingClientRect();
    return { x: event.clientX - (box?.left ?? 0), y: event.clientY - (box?.top ?? 0) };
  };
  const grab = (event: PointerEvent<HTMLDivElement>) => {
    const p = paper.current;
    if (!p || phaseRef.current !== 'ready' || auto.current !== null || event.button !== 0) return;
    const at = slotPoint(event);
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    capturePointer(event.currentTarget, event.pointerId);
    p.hold(p.sliceAt(at.y), at.x < p.width / 2 ? -1 : 1);
    wake();
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const p = paper.current;
    if (!p) return;
    if (drag.current) {
      if (drag.current.id !== event.pointerId) return;
      const before = p.ripped;
      p.pull(event.clientX - drag.current.x, event.clientY - drag.current.y);
      rippedFrom(before);
      wake();
      return;
    }
    if (event.pointerType === 'touch' || phaseRef.current !== 'ready') return;
    const now = performance.now();
    const passed = hover.current;
    hover.current = { x: event.clientX, at: now };
    if (!passed || now - passed.at > 80) return;
    const speed = Math.abs(event.clientX - passed.x) / Math.max(8, now - passed.at);
    p.puff(p.sliceAt(slotPoint(event).y), -Math.min(0.3, speed * 0.1));
    wake();
  };
  const drop = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    letGo();
  };

  const ready = phase === 'ready';
  const printing = phase === 'printing';
  const out = ready || printing;
  const status = printing ? t('printing') : ready ? t('printed') : t('idle');
  const canPrint = onPrint !== undefined && !printed && (phase === 'idle' || phase === 'torn');
  const active = canPrint || ready;
  const action = canPrint ? t('print') : t('tear');
  const swap = {
    initial: { opacity: 0, y: reduce ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduce ? 0 : -12 },
    transition: reduce ? { duration: 0.15 } : SPRING_SWAP,
  };

  return (
    <div
      className={cn(
        'w-76 max-w-full [--paper-ink:var(--foreground)] [--paper:var(--card)] [--stamp:var(--destructive)] dark:[--stamp:color-mix(in_oklab,var(--destructive)_58%,var(--background))] dark:[--paper-ink:var(--background)] dark:[--paper:var(--foreground)]',
        className,
      )}
    >
      <div
        ref={groupRef}
        className="relative flex origin-top flex-col items-center motion-reduce:translate-none!"
        style={{ translate: startsLow ? `0 ${REST_LOW}%` : '0 0' }}
      >
        <div aria-hidden="true" className="relative -mb-2.5 flex h-8 w-[66%] items-stretch">
          <div className="my-0.5 w-2 rounded-l-md border border-border bg-muted" />
          <div className="relative flex-1 overflow-hidden bg-(--paper)">
            <div
              ref={rollRef}
              className="absolute inset-x-0 -top-2 -bottom-2"
              style={{
                background: `repeating-linear-gradient(transparent 0 ${ROLL_LINE - 1}px, color-mix(in oklab, var(--paper-ink) 14%, transparent) ${ROLL_LINE - 1}px ${ROLL_LINE}px)`,
              }}
            />
            <div className="absolute inset-0 shadow-[inset_0_9px_8px_-5px_color-mix(in_oklab,black_32%,transparent),inset_0_-9px_8px_-5px_color-mix(in_oklab,black_32%,transparent)]" />
          </div>
          <div className="my-0.5 w-2 rounded-r-md border border-border bg-muted" />
        </div>

        <div data-part="panel" className="relative w-full rounded-3xl border bg-card p-3">
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-10 min-w-0 flex-1 items-center justify-between gap-2 overflow-hidden rounded-2xl bg-muted px-3 font-medium text-foreground text-sm">
              <span role="status" className="sr-only">
                {status}
              </span>
              <span aria-hidden="true" className="relative flex min-w-0 items-center">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.span key={status} {...swap} className="block truncate">
                    {status}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span aria-hidden="true" className="relative flex h-4 items-center">
                <AnimatePresence initial={false} mode="popLayout">
                  {ready ? (
                    <motion.svg
                      key="done"
                      {...swap}
                      viewBox="0 0 16 16"
                      fill="none"
                      className="size-4"
                    >
                      <motion.path
                        d="M3 8.5l3.4 3.4L13 4.8"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: reduce ? 1 : 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.28, delay: 0.08, ease: EASE_OUT }}
                      />
                    </motion.svg>
                  ) : (
                    <motion.span key="bars" {...swap} className="block">
                      <span ref={barsRef} className="flex h-3.5 items-stretch gap-[2px]">
                        {Array.from({ length: BARS }, (_, i) => (
                          <span
                            // biome-ignore lint/suspicious/noArrayIndexKey: a bar is its position
                            key={i}
                            className="w-[3px] rounded-full bg-primary"
                            style={{ opacity: BAR_OFF }}
                          />
                        ))}
                      </span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </div>
            <button
              type="button"
              aria-disabled={!active}
              aria-label={action}
              onClick={canPrint ? onPrint : tear}
              className={cn(
                'h-10 min-w-24 rounded-full bg-primary px-4 font-medium text-primary-foreground text-sm transition-[scale,opacity] duration-150',
                'focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2',
                active
                  ? 'active:scale-95 motion-reduce:active:scale-100'
                  : 'cursor-default opacity-45',
              )}
            >
              <span aria-hidden="true" className="relative flex justify-center">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.span key={action} {...swap} className="block whitespace-nowrap">
                    {action}
                  </motion.span>
                </AnimatePresence>
              </span>
            </button>
          </div>

          <div
            aria-hidden="true"
            className="relative mt-3.5 h-2.5 overflow-hidden rounded-full bg-foreground dark:bg-background dark:ring-1 dark:ring-border"
          >
            <div
              className={cn(
                'absolute inset-x-4 top-0 h-1/2 transition-opacity duration-300',
                printing && !still ? 'opacity-100' : 'opacity-0',
              )}
            >
              <div
                ref={headRef}
                className="h-full"
                style={{
                  background:
                    'linear-gradient(transparent, color-mix(in oklab, var(--primary) 75%, transparent))',
                  maskImage: HEAD_FADE,
                }}
              />
            </div>
          </div>
        </div>

        <div
          data-stamped={stamped ? '' : undefined}
          className="group/paper relative z-10 -mt-[18px] w-[calc(100%-3.5rem)]"
          style={count ? { height: count * SLICE - TAIL } : undefined}
        >
          <figure
            ref={sheetRef}
            aria-label={t('receipt')}
            className={cn(
              sheetClass(paperClassName),
              'pointer-events-none relative transition-[opacity,visibility]',
              !out && 'invisible',
              (bends || !out) && 'opacity-0',
            )}
            style={{
              ...PAPER_INK,
              marginTop: -TAIL,
              clipPath: CUT_BOTTOM,
              transitionDuration: still ? `${REDUCED}ms` : '0ms',
            }}
          >
            {children}
            {stamp ? <Stamp>{stamp}</Stamp> : null}
          </figure>
          {bends ? (
            <div ref={clipRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div
                ref={shadowRef}
                className="absolute inset-x-1 top-0 origin-top bg-foreground/25 blur-[7px] dark:bg-background/60 will-change-transform"
                style={{ height: count * SLICE }}
              />
              <div
                ref={stripRef}
                onPointerDown={grab}
                onPointerMove={move}
                onPointerUp={drop}
                onPointerCancel={drop}
                className={cn(
                  'absolute inset-0',
                  TOUCH_GESTURE_CLASS,
                  (ready || phase === 'torn') &&
                    'pointer-events-auto cursor-grab touch-none active:cursor-grabbing supports-[touch-action:pan-down]:touch-pan-down',
                )}
              >
                <Slices count={count} className={paperClassName} stamp={stamp}>
                  {children}
                </Slices>
              </div>
              <div
                className={cn(
                  'absolute inset-x-0 top-0 transition-opacity duration-300',
                  printing ? 'opacity-100' : 'opacity-0',
                )}
              >
                <div
                  ref={glowRef}
                  className="origin-top"
                  style={{
                    height: GLOW,
                    background:
                      'linear-gradient(color-mix(in oklab, var(--primary) 42%, transparent), color-mix(in oklab, var(--primary) 14%, transparent) 35%, transparent)',
                  }}
                />
                <div
                  className="absolute inset-x-0 top-0 h-[1.5px]"
                  style={{
                    background: 'color-mix(in oklab, var(--primary) 70%, var(--paper))',
                    maskImage: HEAD_FADE,
                  }}
                />
              </div>
              <div ref={scrapsRef} className="absolute top-0 left-1/2">
                {Array.from({ length: SCRAPS }, (_, i) => (
                  <span
                    // biome-ignore lint/suspicious/noArrayIndexKey: a scrap is its position
                    key={i}
                    className="absolute bg-(--paper) opacity-0 ring-[0.5px] ring-border"
                    style={{ width: 3 + (i % 4) * 1.5, height: 2.5 + (i % 3) * 1.5 }}
                  />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
