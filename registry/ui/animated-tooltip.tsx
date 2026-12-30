'use client';

import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react';
import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { cn } from '@/lib/utils';

export type TooltipShape = 'cloud' | 'pill' | 'ribbon' | 'wave' | 'card' | 'burst' | 'speech';
type Curve = [number, number, number, number];

interface Look {
  width: number;
  height: number;
  bottom: string;
  transformOrigin: string;
  d: string;
  base: Variants;
  content: Variants;
  contentStyle?: CSSProperties;
}

const soft: Curve = [0.22, 1, 0.36, 1];
const quick: Curve = [0.55, 0, 1, 0.45];

const looks: Record<TooltipShape, Look> = {
  cloud: {
    width: 232,
    height: 174,
    bottom: 'calc(100% + 0.5rem)',
    transformOrigin: '50% 100%',
    d: 'M 199,21.9 C 152,22.2 109,35.7 78.8,57.4 48,79.1 29,109 29,142 29,172 45.9,201 73.6,222 101,243 140,258 183,260 189,270 200,282 200,282 200,282 211,270 217,260 261,258 299,243 327,222 354,201 371,172 371,142 371,109 352,78.7 321,57 290,35.3 247,21.9 199,21.9 Z',
    base: {
      from: { scale: 0, rotate: -180, opacity: 0 },
      on: { scale: 1, rotate: 0, opacity: 1, transition: { duration: 0.6, ease: soft } },
      to: { scale: 0, opacity: 0, transition: { duration: 0.18, ease: quick } },
    },
    content: {
      from: { y: 20, opacity: 0 },
      on: { y: 0, opacity: 1, transition: { duration: 0.3, delay: 0.25, ease: soft } },
      to: { y: 20, opacity: 0, transition: { duration: 0.1, ease: quick } },
    },
    contentStyle: { marginBottom: '0.75em' },
  },
  pill: {
    width: 240,
    height: 180,
    bottom: 'calc(100% - 0.25rem)',
    transformOrigin: '50% 100%',
    d: 'M 314,100 C 313,100 312,100 311,100 L 89.5,100 C 55.9,100 29.1,121 29.1,150 29.1,178 53.1,201 89.5,201 L 184,201 200,223 217,201 311,201 C 344,201 371,178 371,150 371,122 346,99 314,100 Z',
    base: {
      from: { rotate: 35, opacity: 0 },
      on: { rotate: 0, opacity: 1, transition: { duration: 0.2, ease: 'easeOut' } },
      to: { rotate: -35, opacity: 0, transition: { duration: 0.2, ease: quick } },
    },
    content: {
      from: { x: 50, rotate: 6, opacity: 0 },
      on: {
        x: 0,
        rotate: 0,
        opacity: 1,
        transition: { type: 'spring', stiffness: 260, damping: 12, delay: 0.05 },
      },
      to: { x: -30, rotate: -6, opacity: 0, transition: { duration: 0.2, ease: quick } },
    },
  },
  ribbon: {
    width: 240,
    height: 180,
    bottom: 'calc(100% - 0.25rem)',
    transformOrigin: '50% 0%',
    d: 'M 22,108 22,236 C 22,236 64,216 103,212 142,208 184,212 184,212 L 200,229 216,212 C 216,212 258,207 297,212 336,217 378,236 378,236 L 378,108 C 378,108 318,83.7 200,83.7 82,83.7 22,108 22,108 Z',
    base: {
      from: { y: -60, scale: 0.5, opacity: 0 },
      on: {
        y: 0,
        scale: 1,
        opacity: 1,
        transition: { type: 'spring', bounce: 0.5, duration: 0.8 },
      },
      to: { y: -60, scale: 0.5, opacity: 0, transition: { duration: 0.2, ease: quick } },
    },
    content: {
      from: { y: 20, opacity: 0 },
      on: { y: 0, opacity: 1, transition: { duration: 0.3, delay: 0.1, ease: soft } },
      to: { y: 20, opacity: 0, transition: { duration: 0.1, ease: quick } },
    },
    contentStyle: { marginBottom: '0.75em' },
  },
  wave: {
    width: 240,
    height: 180,
    bottom: 'calc(100% - 0.25rem)',
    transformOrigin: '50% 100%',
    d: 'M 92.4,79 C 136,79 154,115 200,116 246,117 263,80.4 308,79 353,77.6 381,111 381,150 381,189 346,220 308,221 270,222 236,188 200,188 164,188 130,222 92.4,221 54.4,220 19,189 19,150 19,111 48.6,79 92.4,79 Z',
    base: {
      from: { scaleX: 1.2, opacity: 0 },
      on: { scaleX: 1, opacity: 1, transition: { duration: 0.4, ease: soft } },
      to: { scaleX: 1.1, scaleY: 0.9, opacity: 0, transition: { duration: 0.2, ease: quick } },
    },
    content: {
      from: { scale: 0.8, opacity: 0 },
      on: { scale: 1, opacity: 1, transition: { duration: 0.3, delay: 0.1, ease: soft } },
      to: { scale: 0.8, opacity: 0, transition: { duration: 0.15, ease: quick } },
    },
  },
  card: {
    width: 240,
    height: 180,
    bottom: 'calc(100% + 0.25rem)',
    transformOrigin: '50% 100%',
    d: 'M 44.5,24 C 148,24 252,24 356,24 367,24 376,32.9 376,44 L 376,256 C 376,267 367,276 356,276 252,276 148,276 44.5,276 33.4,276 24.5,267 24.5,256 L 24.5,44 C 24.5,32.9 33.4,24 44.5,24 Z',
    base: {
      from: { y: 100, scaleX: 0.3, scaleY: 1.3, opacity: 0 },
      on: {
        y: 0,
        scaleX: 1,
        scaleY: 1,
        opacity: 1,
        transition: { type: 'spring', bounce: 0.45, duration: 0.9 },
      },
      to: {
        y: 100,
        scaleX: 0,
        scaleY: 1.5,
        opacity: 0,
        transition: { duration: 0.25, ease: quick },
      },
    },
    content: {
      from: { y: 10, opacity: 0 },
      on: { y: 0, opacity: 1, transition: { duration: 0.3, delay: 0.08, ease: 'easeOut' } },
      to: { y: -20, opacity: 0, transition: { duration: 0.15, ease: quick } },
    },
  },
  burst: {
    width: 220,
    height: 165,
    bottom: 'calc(100% + 0.25rem)',
    transformOrigin: '50% 100%',
    d: 'M 94.9,90.2 101,30.7 163,72.3 229,17.7 263,68.2 319,55.9 315,102 375,144 316,175 340,228 265,220 251,263 180,233 143,282 98.9,218 57.5,236 82,189 25,170 82.8,141 48.7,93.7 Z',
    base: {
      from: { scale: 0, rotate: -20, opacity: 0 },
      on: {
        scale: [0, 1.15, 1],
        rotate: [-20, 6, 0],
        opacity: 1,
        transition: { duration: 0.7, ease: soft, times: [0, 0.6, 1] },
      },
      to: { scale: 0, opacity: 0, transition: { duration: 0.18, ease: quick } },
    },
    content: {
      from: { scale: 0.7, opacity: 0 },
      on: { scale: 1, opacity: 1, transition: { duration: 0.3, delay: 0.25, ease: soft } },
      to: { scale: 0.7, opacity: 0, transition: { duration: 0.1, ease: quick } },
    },
    contentStyle: { width: '55%' },
  },
  speech: {
    width: 240,
    height: 180,
    bottom: 'calc(100% + 0.5rem)',
    transformOrigin: '50% 100%',
    d: 'M 32.1,42.7 54.5,257 185,257 193,269 200,282 207,269 214,257 342,257 368,23.9 Z',
    base: {
      from: { y: -40, opacity: 0 },
      on: { y: 0, opacity: 1, transition: { type: 'spring', bounce: 0.5, duration: 0.8 } },
      to: { y: -40, opacity: 0, transition: { duration: 0.2, ease: quick } },
    },
    content: {
      from: { y: 20, opacity: 0 },
      on: {
        y: 0,
        opacity: 1,
        transition: { type: 'spring', bounce: 0.4, duration: 0.8, delay: 0.2 },
      },
      to: { y: 20, opacity: 0, transition: { duration: 0.15, ease: quick } },
    },
    contentStyle: { marginBottom: '1.25em' },
  },
};

export interface AnimatedTooltipProps extends Omit<ComponentProps<'button'>, 'content'> {
  content: ReactNode;
  shape?: TooltipShape;
  accentColor?: string;
  shapeColor?: string;
  textColor?: string;
}

const GAP = 8;

export function AnimatedTooltip({
  content,
  shape = 'cloud',
  accentColor = 'var(--success)',
  shapeColor = 'var(--foreground)',
  textColor = 'var(--background)',
  className,
  children,
  ...props
}: AnimatedTooltipProps) {
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(0);
  const root = useRef<HTMLSpanElement>(null);
  const still = useReducedMotion();
  const id = useId();
  const look = looks[shape];

  useLayoutEffect(() => {
    if (!open || !root.current) return;
    const box = root.current.getBoundingClientRect();
    const left = box.left + box.width / 2 - look.width / 2;
    const room = document.documentElement.clientWidth - GAP - look.width;
    setShift(Math.max(GAP, Math.min(left, Math.max(GAP, room))) - left);
  }, [open, look.width]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);

  const plain: Variants = { from: { opacity: 0 }, on: { opacity: 1 }, to: { opacity: 0 } };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: The button inside takes the keyboard.
    <span
      ref={root}
      data-slot="animated-tooltip"
      className="relative inline-block"
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <button
        type="button"
        aria-describedby={open ? id : undefined}
        style={{ color: open ? accentColor : undefined }}
        className={cn(
          'inline-block select-none rounded-lg px-3 py-2 font-medium text-foreground outline-none transition-colors duration-300 ease-out focus-visible:ring-2 focus-visible:ring-ring',
          className,
        )}
        {...props}
      >
        {children}
      </button>
      <AnimatePresence>
        {open ? (
          <motion.span
            id={id}
            role="tooltip"
            variants={still ? plain : look.base}
            initial="from"
            animate="on"
            exit="to"
            className="pointer-events-none absolute left-1/2 z-50 flex items-center justify-center"
            style={{
              bottom: look.bottom,
              width: look.width,
              height: look.height,
              marginLeft: shift - look.width / 2,
              transformOrigin: look.transformOrigin,
            }}
          >
            <svg
              data-part="shape"
              aria-hidden="true"
              viewBox="0 0 400 300"
              className="absolute inset-0 size-full"
            >
              <path
                d={look.d}
                fill={shapeColor}
                stroke={shape === 'speech' ? 'var(--muted-foreground)' : undefined}
                strokeWidth={3}
                strokeLinejoin="round"
              />
            </svg>
            <motion.span
              variants={still ? plain : look.content}
              className="relative w-[65%] text-center text-[0.85rem] leading-[1.4]"
              style={{ color: textColor, ...look.contentStyle }}
            >
              {content}
            </motion.span>
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
