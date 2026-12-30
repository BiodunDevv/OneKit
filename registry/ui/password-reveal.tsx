'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import {
  type ChangeEvent,
  type ComponentProps,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { EASE_OUT, SPRING_MOUSE, SPRING_PRESS } from '@/lib/ease';
import { useMessages } from '@/lib/messages';
import { useHoverCapable } from '@/lib/use-hover-capable';
import { cn } from '@/lib/utils';

export const passwordRevealMessages = {
  password: 'Password',
  show: 'Show password',
  hide: 'Hide password',
};

export type PasswordRevealMessages = typeof passwordRevealMessages;

export interface PasswordRevealProps
  extends Omit<ComponentProps<'input'>, 'type' | 'value' | 'defaultValue' | 'size'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  visible?: boolean;
  defaultVisible?: boolean;
  onVisibleChange?: (visible: boolean) => void;
  autoComplete?: string;
  inputClassName?: string;
  labels?: Partial<PasswordRevealMessages>;
}

const REVEAL_STEP = 0.035;
const REVEAL_SPAN = 0.3;
const HIDE_STEP = 0.018;
const HIDE_SPAN = 0.14;
const LETTER_SPRING = { type: 'spring', stiffness: 520, damping: 13, mass: 0.6 } as const;
const DOT_SPRING = { type: 'spring', stiffness: 640, damping: 15, mass: 0.5 } as const;
const BURST = { duration: 0.2, ease: EASE_OUT } as const;
const QUICK = { duration: 0.12, ease: EASE_OUT } as const;
const LID_SPRING = { type: 'spring', stiffness: 480, damping: 17, mass: 0.6 } as const;
const PUPIL_SPRING = { type: 'spring', stiffness: 600, damping: 14, mass: 0.5 } as const;
const LOOK_X = 2.8;
const LOOK_Y = 1.6;
const LOOK_REACH = 160;
const FADE = { duration: 0.15, ease: EASE_OUT } as const;
const BULLET = '•';

const LID_UPPER_OPEN = 'M1.5 12C5 2.5 19 2.5 22.5 12';
const LID_LOWER_OPEN = 'M1.5 12C5 21.5 19 21.5 22.5 12';
const LID_SHUT = 'M1.5 12C5 17 19 17 22.5 12';
const LASHES = ['M6 15.3 4.6 17.8', 'M12 16.8v2.8', 'M18 15.3 19.4 17.8'];

interface CaretMove {
  ratio: number;
  tick: number;
}

function caretRatio(input: HTMLInputElement) {
  const length = input.value.length;
  return length ? (input.selectionEnd ?? length) / length : 0;
}

interface Run {
  id: number;
  reveal: boolean;
  text: string;
}

export function PasswordReveal({
  value: valueProp,
  defaultValue = '',
  onValueChange,
  visible: visibleProp,
  defaultVisible = false,
  onVisibleChange,
  autoComplete = 'current-password',
  inputClassName,
  labels,
  className,
  id: idProp,
  onChange,
  disabled,
  ...rest
}: PasswordRevealProps) {
  const t = useMessages('PasswordReveal', passwordRevealMessages, labels);
  const reduce = Boolean(useReducedMotion());
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = valueProp ?? internalValue;
  const [internalVisible, setInternalVisible] = useState(defaultVisible);
  const visible = visibleProp ?? internalVisible;
  const inputRef = useRef<HTMLInputElement>(null);
  const [run, setRun] = useState<Run | null>(null);
  const lastVisible = useRef(visible);
  const [caret, setCaret] = useState<CaretMove | null>(null);
  const trackCaret = (input: HTMLInputElement) =>
    setCaret((prev) => ({ ratio: caretRatio(input), tick: (prev?.tick ?? 0) + 1 }));

  useEffect(() => {
    const onSelectionChange = () => {
      const input = inputRef.current;
      if (input && document.activeElement === input) {
        setCaret((prev) => ({ ratio: caretRatio(input), tick: (prev?.tick ?? 0) + 1 }));
      }
    };
    document.addEventListener('selectionchange', onSelectionChange);
    return () => document.removeEventListener('selectionchange', onSelectionChange);
  }, []);

  useLayoutEffect(() => {
    if (lastVisible.current === visible) return;
    lastVisible.current = visible;
    const input = inputRef.current;
    const chars = Array.from(value);
    const fits =
      input !== null &&
      input.scrollWidth <= input.clientWidth &&
      chars.every((c) => c >= ' ' && c <= '~');
    if (reduce || chars.length === 0 || !fits) {
      setRun(null);
      return;
    }
    setRun((prev) => ({ id: (prev?.id ?? 0) + 1, reveal: visible, text: value }));
  }, [visible, value, reduce]);

  const active = run !== null && run.text === value ? run : null;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    trackCaret(event.target);
    if (valueProp === undefined) setInternalValue(event.target.value);
    onValueChange?.(event.target.value);
  };

  const toggle = () => {
    const next = !visible;
    if (visibleProp === undefined) setInternalVisible(next);
    onVisibleChange?.(next);
  };

  const ariaLabel = rest['aria-label'] ?? (rest['aria-labelledby'] ? undefined : t('password'));

  return (
    <div className={cn('relative w-full', className)}>
      <input
        {...rest}
        ref={inputRef}
        id={id}
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={handleChange}
        onSelect={(event) => {
          rest.onSelect?.(event);
          trackCaret(event.currentTarget);
        }}
        disabled={disabled}
        autoComplete={autoComplete}
        aria-label={ariaLabel}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        className={cn(
          'h-9 w-full rounded-full border border-border bg-background pr-10 pl-3.5 font-mono text-sm',
          'caret-foreground placeholder:font-sans placeholder:text-muted-foreground',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'disabled:cursor-not-allowed disabled:opacity-50',
          active ? 'text-transparent' : 'text-foreground',
          inputClassName,
        )}
      />
      {active ? <RunLayer key={active.id} run={active} onDone={() => setRun(null)} /> : null}
      <div className="absolute inset-y-0 right-1 flex items-center">
        <motion.button
          type="button"
          aria-label={t('show')}
          aria-pressed={visible}
          aria-controls={id}
          disabled={disabled}
          onClick={toggle}
          whileTap={reduce ? undefined : { scale: 0.88 }}
          transition={SPRING_PRESS}
          className={cn(
            'flex size-7 items-center justify-center rounded-full text-muted-foreground transition-colors duration-200',
            'hover:bg-muted/60 hover:text-foreground',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
            'disabled:pointer-events-none disabled:opacity-50',
          )}
        >
          <EyeIcon visible={visible} reduce={reduce} caret={caret} />
        </motion.button>
      </div>
    </div>
  );
}

function EyeIcon({
  visible,
  reduce,
  caret,
}: {
  visible: boolean;
  reduce: boolean;
  caret: CaretMove | null;
}) {
  const instant = { duration: 0 };
  const lid = reduce ? instant : LID_SPRING;
  const hoverCapable = useHoverCapable();
  const svgRef = useRef<SVGSVGElement>(null);
  const lookX = useMotionValue(0);
  const lookY = useMotionValue(0);
  const pupilX = useSpring(lookX, SPRING_MOUSE);
  const pupilY = useSpring(lookY, SPRING_MOUSE);
  const follow = visible && !reduce;

  useEffect(() => {
    if (!follow || !hoverCapable) return;
    const onMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const box = svgRef.current?.getBoundingClientRect();
      if (!box) return;
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      const distance = Math.hypot(dx, dy);
      if (distance < 1) {
        lookX.set(0);
        lookY.set(0);
        return;
      }
      const reach = Math.min(1, distance / LOOK_REACH);
      lookX.set((dx / distance) * LOOK_X * reach);
      lookY.set((dy / distance) * LOOK_Y * reach);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [follow, hoverCapable, lookX, lookY]);

  useEffect(() => {
    if (!follow || !caret) return;
    lookX.set(-LOOK_X + (LOOK_X - 0.6) * caret.ratio);
    lookY.set(0);
  }, [caret, follow, lookX, lookY]);

  useEffect(() => {
    if (follow) return;
    lookX.set(0);
    lookY.set(0);
  }, [follow, lookX, lookY]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-[18px] overflow-visible"
    >
      <motion.path
        initial={false}
        animate={{ d: visible ? LID_UPPER_OPEN : LID_SHUT }}
        transition={lid}
      />
      <motion.path
        initial={false}
        animate={{ d: visible ? LID_LOWER_OPEN : LID_SHUT }}
        transition={lid}
      />
      <motion.g style={{ x: pupilX, y: pupilY }}>
        <motion.circle
          cx="12"
          cy="12"
          r="3.4"
          style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}
          initial={false}
          animate={
            reduce
              ? { scale: 1, opacity: visible ? 1 : 0 }
              : visible
                ? { scale: 1, opacity: 1 }
                : { scale: 0, opacity: 0 }
          }
          transition={
            reduce
              ? { scale: instant, opacity: FADE }
              : visible
                ? { scale: { ...PUPIL_SPRING, delay: 0.08 }, opacity: { ...QUICK, delay: 0.08 } }
                : { scale: QUICK, opacity: QUICK }
          }
        />
      </motion.g>
      {LASHES.map((d, index) => (
        <motion.path
          key={d}
          d={d}
          initial={false}
          animate={
            visible ? { pathLength: reduce ? 1 : 0, opacity: 0 } : { pathLength: 1, opacity: 1 }
          }
          transition={
            reduce
              ? { pathLength: instant, opacity: FADE }
              : visible
                ? { pathLength: QUICK, opacity: QUICK }
                : {
                    pathLength: { ...BURST, delay: 0.1 + index * 0.04 },
                    opacity: { ...QUICK, delay: 0.1 + index * 0.04 },
                  }
          }
        />
      ))}
    </svg>
  );
}

function RunLayer({ run, onDone }: { run: Run; onDone: () => void }) {
  const chars = Array.from(run.text);
  const count = chars.length;
  const step = run.reveal
    ? Math.min(REVEAL_STEP, REVEAL_SPAN / count)
    : Math.min(HIDE_STEP, HIDE_SPAN / count);
  const lastIndex = run.reveal ? count - 1 : 0;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-px flex items-center overflow-hidden pr-10 pl-3.5 font-mono text-sm whitespace-pre text-foreground"
    >
      {chars.map((char, index) => {
        const delay = (run.reveal ? index : count - 1 - index) * step;
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed-order glyph cells
          <span key={index} className="relative inline-block">
            <motion.span
              className="inline-block origin-bottom"
              initial={
                run.reveal
                  ? { opacity: 0, y: -7, scale: 0.4, filter: 'blur(3px)' }
                  : { opacity: 1, y: 0, scaleY: 1, filter: 'blur(0px)' }
              }
              animate={
                run.reveal
                  ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
                  : { opacity: 0, y: 2, scaleY: 0.2, filter: 'blur(2px)' }
              }
              transition={
                run.reveal
                  ? {
                      default: { ...LETTER_SPRING, delay },
                      opacity: { ...QUICK, delay },
                      filter: { ...BURST, delay },
                    }
                  : { default: { ...QUICK, delay }, filter: { ...QUICK, delay } }
              }
              onAnimationComplete={run.reveal && index === lastIndex ? onDone : undefined}
            >
              {char}
            </motion.span>
            <motion.span
              className="absolute inset-0 flex items-center justify-center"
              initial={run.reveal ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
              animate={run.reveal ? { opacity: 0, scale: 2.2 } : { opacity: 1, scale: 1 }}
              transition={
                run.reveal
                  ? { default: { ...BURST, delay }, opacity: { ...BURST, delay } }
                  : {
                      default: { ...DOT_SPRING, delay: delay + 0.04 },
                      opacity: { ...QUICK, delay: delay + 0.04 },
                    }
              }
              onAnimationComplete={!run.reveal && index === lastIndex ? onDone : undefined}
            >
              {BULLET}
            </motion.span>
          </span>
        );
      })}
    </div>
  );
}
